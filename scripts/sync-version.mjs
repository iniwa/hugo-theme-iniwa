import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DEFAULT_CACHE_REPO = '/var/lib/iniwa-cms/hugo-theme-iniwa.git';

function fail(message) {
	console.error(message);
	process.exitCode = 1;
}

function git(cwd, args, options = {}) {
	const result = spawnSync('git', ['-C', cwd, ...args], {
		encoding: 'utf8',
		input: options.input,
		maxBuffer: 64 * 1024 * 1024,
	});
	if (result.error) {
		throw result.error;
	}
	if (result.status !== 0 && !options.allowFailure) {
		throw new Error('git ' + args.join(' ') + ' failed: ' + (result.stderr || result.stdout).trim());
	}
	return { status: result.status, stdout: result.stdout.trim(), stderr: result.stderr.trim() };
}

function shellQuote(value) {
	return "'" + String(value).replace(/'/g, "'\\''") + "'";
}

function resolveCommit(repo, ref) {
	return git(repo, ['rev-parse', '--verify', ref + '^{commit}']).stdout;
}

function isPublished(repo, sha) {
	const main = git(repo, ['rev-parse', '--verify', 'refs/remotes/origin/main^{commit}'], { allowFailure: true });
	if (main.status !== 0) {
		return false;
	}
	return git(repo, ['merge-base', '--is-ancestor', sha, 'refs/remotes/origin/main'], { allowFailure: true }).status === 0;
}

function ssh(host, command, input) {
	const args = ['-o', 'BatchMode=yes', host, command];
	const result = spawnSync('ssh', args, {
		encoding: 'utf8',
		input,
		maxBuffer: 64 * 1024 * 1024,
	});
	if (result.error) {
		throw result.error;
	}
	if (result.status !== 0) {
		throw new Error('ssh ' + host + ' failed: ' + (result.stderr || result.stdout).trim());
	}
	return result.stdout.trim();
}

function parseArgs(argv) {
	const options = {};
	for (let index = 0; index < argv.length; index += 1) {
		const arg = argv[index];
		if (!arg.startsWith('--')) {
			throw new Error('Unexpected argument: ' + arg);
		}
		const key = arg.slice(2);
		if (key === 'apply' || key === 'main' || key === 'help') {
			options[key] = true;
			continue;
		}
		const value = argv[index + 1];
		if (value === undefined || value.startsWith('--')) {
			throw new Error('Missing value for --' + key);
		}
		options[key] = value;
		index += 1;
	}
	return options;
}

function printHelp() {
	console.log(`Usage:
  node scripts/sync-version.mjs cache [--commit <ref>] [--main]
      Bundle a theme commit from this repository on the local machine and
      fetch it into the Pi theme cache. Without --main only refs/cache/<sha>
      is written; refs/heads/main stays unchanged. --main requires the commit
      to be contained in refs/remotes/origin/main (fetch origin main after
      publishing) and fast-forwards only.
      Options: --theme <dir> --pi-host <ssh-alias> --cache-repo <path>

  node scripts/sync-version.mjs pins [--commit <ref>] [--apply]
      Show or stage the same submodule pin in both site worktrees. The theme
      submodule path is detected as themes/hugo-theme-iniwa or the legacy
      themes/robust-iniwa. Unpublished commits are refused. Without --apply
      nothing is changed. Stage only; commits, pushes and Cloudflare settings
      remain explicit separate steps.
      Options: --theme <dir> --k <dir> --n <dir>

Environment: --pi-host defaults to iniwapi-multica and --cache-repo to
${DEFAULT_CACHE_REPO}.`);
}

function syncCache(options) {
	const theme = path.resolve(options.theme ?? REPO_ROOT);
	const sha = resolveCommit(theme, options.commit ?? 'HEAD');
	const host = options['pi-host'] ?? 'iniwapi-multica';
	const cacheRepo = options['cache-repo'] ?? DEFAULT_CACHE_REPO;
	const updateMain = options.main === true;
	if (updateMain && !isPublished(theme, sha)) {
		throw new Error(
			'Commit ' +
				sha +
				' is not contained in refs/remotes/origin/main. Publish the theme first, run git fetch origin main, then retry with --main.',
		);
	}
	const temp = mkdtempSync(path.join(tmpdir(), 'iniwa-theme-sync-'));
	try {
		const clone = path.join(temp, 'repo');
		const bundle = path.join(temp, 'theme.bundle');
		git(temp, ['clone', '--quiet', '--shared', '--no-checkout', theme, clone]);
		git(clone, ['update-ref', 'refs/cache/' + sha, sha]);
		git(clone, ['bundle', 'create', bundle, 'refs/cache/' + sha]);
		const encoded = readFileSync(bundle).toString('base64');
		const remoteBundle = '/tmp/iniwa-theme-' + sha.slice(0, 12) + '.bundle';
		const remote = [
			'set -e',
			'tmp=' + shellQuote(remoteBundle),
			'base64 -d > "$tmp"',
			'chmod 644 "$tmp"',
			'trap \'rm -f "$tmp"\' EXIT',
			'sudo -u iniwa-cms git -C ' + shellQuote(cacheRepo) + ' fetch --quiet --no-tags "$tmp" ' + shellQuote('refs/cache/' + sha + ':refs/cache/' + sha),
			'sudo -u iniwa-cms git -C ' + shellQuote(cacheRepo) + ' cat-file -e ' + shellQuote(sha + '^{commit}'),
		];
		if (updateMain) {
			remote.push(
				'sudo -u iniwa-cms git -C ' + shellQuote(cacheRepo) + ' merge-base --is-ancestor refs/heads/main ' + shellQuote(sha),
				'sudo -u iniwa-cms git -C ' + shellQuote(cacheRepo) + ' update-ref refs/heads/main ' + shellQuote(sha),
			);
		}
		ssh(host, remote.join('; '), encoded);
		const state = ssh(
			host,
			'sudo -u iniwa-cms git -C ' +
				shellQuote(cacheRepo) +
				' rev-parse ' +
				shellQuote('refs/cache/' + sha) +
				' refs/heads/main',
		).split(/\r?\n/);
		console.log('Pi cache candidate: refs/cache/' + sha + ' -> ' + state[0]);
		console.log('Pi cache main: ' + state[1] + (updateMain ? ' (updated)' : ' (unchanged)'));
	} finally {
		rmSync(temp, { recursive: true, force: true });
	}
}

const THEME_SUBMODULE_PATHS = ['themes/hugo-theme-iniwa', 'themes/robust-iniwa'];

function findThemeSubmodule(site, label) {
	const entries = git(site, ['ls-files', '-s', '--', ...THEME_SUBMODULE_PATHS])
		.stdout.split(/\r?\n/u)
		.map((line) => line.match(/^160000 ([0-9a-f]{40}) 0\t(.+)$/u))
		.filter((match) => match !== null && THEME_SUBMODULE_PATHS.includes(match[2]));
	if (entries.length === 0) {
		throw new Error(
			label + ': theme submodule entry was not found at ' + THEME_SUBMODULE_PATHS.join(' or '),
		);
	}
	if (entries.length > 1) {
		throw new Error(
			label +
				': multiple theme submodule entries found: ' +
				entries.map((match) => match[2]).join(', '),
		);
	}
	return { sha: entries[0][1], path: entries[0][2] };
}

function sitePin(site, label, sha, apply) {
	const indexPath = path.join(site, '.git');
	if (!existsSync(indexPath)) {
		throw new Error(label + ': not a git worktree: ' + site);
	}
	const entry = findThemeSubmodule(site, label);
	const current = entry.sha;
	const themePath = entry.path;
	if (current === sha) {
		console.log(label + ': ' + themePath + ' already ' + sha + ' (unchanged)');
		return;
	}
	if (!apply) {
		console.log(label + ': ' + themePath + ' ' + current + ' -> ' + sha + ' (dry-run)');
		return;
	}
	git(site, ['update-index', '--cacheinfo', '160000,' + sha + ',' + themePath]);
	const updated = git(site, ['ls-files', '-s', '--', themePath]).stdout;
	if (!updated.startsWith('160000 ' + sha + ' 0\t' + themePath)) {
		throw new Error(label + ': failed to stage ' + themePath);
	}
	console.log(label + ': ' + themePath + ' ' + current + ' -> ' + sha + ' (staged)');
}

function syncPins(options) {
	const theme = path.resolve(options.theme ?? REPO_ROOT);
	const sha = resolveCommit(theme, options.commit ?? 'HEAD');
	if (!isPublished(theme, sha)) {
		throw new Error(
			'Commit ' +
				sha +
				' is not published to refs/remotes/origin/main. Refusing to mix an unpublished theme into site pins. For local preview use hugo --themesDir.',
		);
	}
	const k = path.resolve(options.k ?? path.join(REPO_ROOT, '..', 'k'));
	const n = path.resolve(options.n ?? path.join(REPO_ROOT, '..', 'n'));
	sitePin(k, 'k', sha, options.apply === true);
	sitePin(n, 'n', sha, options.apply === true);
	console.log('Pins staged only. Review and commit each site on its editing branch, then push separately. Remove temporary site overrides for changes now included in the theme.');
}

const argv = process.argv.slice(2);
const command = argv[0];
if (!command || command === '--help' || command === '-h') {
	printHelp();
} else {
	try {
		const options = parseArgs(argv.slice(1));
		if (options.help) {
			printHelp();
		} else if (command === 'cache') {
			syncCache(options);
		} else if (command === 'pins') {
			syncPins(options);
		} else {
			throw new Error('Unknown command: ' + command);
		}
	} catch (error) {
		fail(error instanceof Error ? error.message : String(error));
	}
}
