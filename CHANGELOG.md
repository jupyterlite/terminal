# Changelog

<!-- <START NEW CHANGELOG ENTRY> -->

## 1.9.0

JupyterLite Terminal 1.9.0 upgrades to cockle 1.10.1 bringing significant improvements including support for `SIGWINCH` and `SIGINT` signals, improvements to quoting and escapes, a better default prompt using the `pwd`, new WASM commands `rg` (`ripgrep`) and `jq`, and a pager for JavaScript and External commands. There is experimental support for running JavaScript and WASM commands from the emscripten filesystem; more will follow on this in subsequent releases.

([Full Changelog](https://github.com/jupyterlite/terminal/compare/v1.8.0...3b30d3da2d6fc12a70af281322399e176b49cff5))

### Enhancements made

- Add `rg` command to demo and UI tests [#143](https://github.com/jupyterlite/terminal/pull/143) ([@ianthomas23](https://github.com/ianthomas23))

### Maintenance and upkeep improvements

- Update to cockle 1.10.1 [#148](https://github.com/jupyterlite/terminal/pull/148) ([@ianthomas23](https://github.com/ianthomas23))
- Update build and test dependencies [#147](https://github.com/jupyterlite/terminal/pull/147) ([@ianthomas23](https://github.com/ianthomas23))
- Delete .github/workflows/rtd-preview.yml [#145](https://github.com/jupyterlite/terminal/pull/145) ([@jasongrout](https://github.com/jasongrout), [@ianthomas23](https://github.com/ianthomas23))
- Allow `jupyterlite-core` 0.9.0 [#144](https://github.com/jupyterlite/terminal/pull/144) ([@jtpio](https://github.com/jtpio), [@ianthomas23](https://github.com/ianthomas23))

### Contributors to this release

The following people contributed discussions, new ideas, code and documentation contributions, and review.
See [our definition of contributors](https://github-activity.readthedocs.io/en/latest/use/#how-does-this-tool-define-contributions-in-the-reports).

([GitHub contributors page for this release](https://github.com/jupyterlite/terminal/graphs/contributors?from=2026-11-20&to=2026-12-10&type=c))

@ianthomas23 ([activity](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Aianthomas23+updated%3A2026-11-20..2026-12-10&type=Issues)) | @jasongrout ([activity](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Ajasongrout+updated%3A2026-11-20..2026-12-10&type=Issues)) | @jtpio ([activity](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Ajtpio+updated%3A2026-11-20..2026-12-10&type=Issues))

<!-- <END NEW CHANGELOG ENTRY> -->

## 1.8.0

JupyterLite Terminal 1.8.0 upgrades to cockle 1.9.1 which brings many improvements including switching to the `emscripten/6x` channel on Emscripten-forge, the addition of new commands `awk` and `find`, sharing the file system between wasm commands, and significant enhancements to command-line handling of redirections, tab completion, variable expansion, handling of Ctrl-C and Ctrl-D, and combining commands with `&&` and `||`.

In addition, this release vendors cockle's `prepare_wasm` script to ensure that JupyterLite deployments use the same version of cockle that it is built against.

([Full Changelog](https://github.com/jupyterlite/terminal/compare/v1.7.1...92566fefd13fb9d040c75e20dda88aafc440ecc6))

### Enhancements made

- Vendor cockle's prepare_wasm script to ensure using correct version [#142](https://github.com/jupyterlite/terminal/pull/142) ([@ianthomas23](https://github.com/ianthomas23))

### Bugs fixed

- Do not replace the global WebSocket [#140](https://github.com/jupyterlite/terminal/pull/140) ([@jtpio](https://github.com/jtpio), [@ianthomas23](https://github.com/ianthomas23))

### Maintenance and upkeep improvements

- Update to cockle 1.9.1 in preparation for 1.8.0 release [#141](https://github.com/jupyterlite/terminal/pull/141) ([@ianthomas23](https://github.com/ianthomas23))
- Add catppuccin theme to demo deployment [#139](https://github.com/jupyterlite/terminal/pull/139) ([@ianthomas23](https://github.com/ianthomas23))

### Contributors to this release

The following people contributed discussions, new ideas, code and documentation contributions, and review.
See [our definition of contributors](https://github-activity.readthedocs.io/en/latest/use/#how-does-this-tool-define-contributions-in-the-reports).

([GitHub contributors page for this release](https://github.com/jupyterlite/terminal/graphs/contributors?from=2026-11-02&to=2026-11-20&type=c))

@ianthomas23 ([activity](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Aianthomas23+updated%3A2026-11-02..2026-11-20&type=Issues)) | @jtpio ([activity](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Ajtpio+updated%3A2026-11-02..2026-11-20&type=Issues))

## 1.7.1

JupyterLite Terminal 1.7.1 is a bug fix release that builds against JupyterLite 0.8.7 to include its `rmdir` bug fix (https://github.com/jupyterlite/jupyterlite/pull/2102).

([Full Changelog](https://github.com/jupyterlite/terminal/compare/v1.7.0...6c61c35f83e070d68e9a379b0f720c2583925195))

### Bugs fixed

- Build against jupyterlite 0.8.7 to fix `rmdir` bug [#138](https://github.com/jupyterlite/terminal/pull/138) ([@ianthomas23](https://github.com/ianthomas23))

### Maintenance and upkeep improvements

- Update `eslint` to version 10 [#137](https://github.com/jupyterlite/terminal/pull/137) ([@ianthomas23](https://github.com/ianthomas23))
- Update `typescript` to version 6 [#136](https://github.com/jupyterlite/terminal/pull/136) ([@ianthomas23](https://github.com/ianthomas23))

### Contributors to this release

The following people contributed discussions, new ideas, code and documentation contributions, and review.
See [our definition of contributors](https://github-activity.readthedocs.io/en/latest/use/#how-does-this-tool-define-contributions-in-the-reports).

([GitHub contributors page for this release](https://github.com/jupyterlite/terminal/graphs/contributors?from=2026-09-29&to=2026-11-02&type=c))

@ianthomas23 ([activity](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Aianthomas23+updated%3A2026-09-29..2026-11-02&type=Issues))

## 1.7.0

JupyterLite Terminal 1.7.0 updates to cockle 1.8.0 which adds support for multiline inputs at the command prompt, and use of Ctrl-L to clear the screen. There are also improvements in support for asynchronous shared drives in JupyterLite.

([Full Changelog](https://github.com/jupyterlite/terminal/compare/v1.6.2...339a9d1aee687a3460e66d4d2766570efcac9faa))

### Enhancements made

- Update to cockle 1.8.0-a1 [#134](https://github.com/jupyterlite/terminal/pull/134) ([@ianthomas23](https://github.com/ianthomas23))
- Update to cockle 1.8.0-a0 [#132](https://github.com/jupyterlite/terminal/pull/132) ([@ianthomas23](https://github.com/ianthomas23))

### Maintenance and upkeep improvements

- Update to cockle 1.8.0 [#135](https://github.com/jupyterlite/terminal/pull/135) ([@ianthomas23](https://github.com/ianthomas23))

### Contributors to this release

The following people contributed discussions, new ideas, code and documentation contributions, and review.
See [our definition of contributors](https://github-activity.readthedocs.io/en/latest/use/#how-does-this-tool-define-contributions-in-the-reports).

([GitHub contributors page for this release](https://github.com/jupyterlite/terminal/graphs/contributors?from=2026-08-10&to=2026-09-29&type=c))

@ianthomas23 ([activity](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Aianthomas23+updated%3A2026-08-10..2026-09-29&type=Issues))

## 1.7.0a1

([Full Changelog](https://github.com/jupyterlite/terminal/compare/v1.7.0a0...2e2aa002756575510176294ac03a3c8805323788))

### Enhancements made

- Update to cockle 1.8.0-a1 [#134](https://github.com/jupyterlite/terminal/pull/134) ([@ianthomas23](https://github.com/ianthomas23))

### Contributors to this release

The following people contributed discussions, new ideas, code and documentation contributions, and review.
See [our definition of contributors](https://github-activity.readthedocs.io/en/latest/use/#how-does-this-tool-define-contributions-in-the-reports).

([GitHub contributors page for this release](https://github.com/jupyterlite/terminal/graphs/contributors?from=2026-08-12&to=2026-09-11&type=c))

@ianthomas23 ([activity](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Aianthomas23+updated%3A2026-08-12..2026-09-11&type=Issues))

## 1.7.0a0

([Full Changelog](https://github.com/jupyterlite/terminal/compare/v1.6.2...04092db8d1723a6e3b1667aa8ab174f2e551ee83))

### Enhancements made

- Update to cockle 1.8.0-a0 [#132](https://github.com/jupyterlite/terminal/pull/132) ([@ianthomas23](https://github.com/ianthomas23))

### Contributors to this release

The following people contributed discussions, new ideas, code and documentation contributions, and review.
See [our definition of contributors](https://github-activity.readthedocs.io/en/latest/use/#how-does-this-tool-define-contributions-in-the-reports).

([GitHub contributors page for this release](https://github.com/jupyterlite/terminal/graphs/contributors?from=2026-08-10&to=2026-08-12&type=c))

@ianthomas23 ([activity](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Aianthomas23+updated%3A2026-08-10..2026-08-12&type=Issues))

## 1.6.2

JupyterLite Terminal 1.6.2 is a bug fix release to support `micromamba 2.9.0` which otherwise causes a failure at the `jupyter lite build` stage of deployment.

([Full Changelog](https://github.com/jupyterlite/terminal/compare/v1.6.1...40c39a7345d777dccbe2dc1e6abbb9ef99f4d760))

### Bugs fixed

- Update to cockle 1.7.1 for release 1.6.2 [#131](https://github.com/jupyterlite/terminal/pull/131) ([@ianthomas23](https://github.com/ianthomas23))

### Contributors to this release

The following people contributed discussions, new ideas, code and documentation contributions, and review.
See [our definition of contributors](https://github-activity.readthedocs.io/en/latest/use/#how-does-this-tool-define-contributions-in-the-reports).

([GitHub contributors page for this release](https://github.com/jupyterlite/terminal/graphs/contributors?from=2026-08-05&to=2026-08-10&type=c))

@ianthomas23 ([activity](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Aianthomas23+updated%3A2026-08-05..2026-08-10&type=Issues))

## 1.6.1

JupyterLite Terminal 1.6.1 is a bug fix release to correct the extension directory name, for use in hybrid JupyterLab/JupyterLite deployments.

([Full Changelog](https://github.com/jupyterlite/terminal/compare/v1.6.0...7aa266866d5387f3b12a3f9bbf7e382ac39cd863))

### Bugs fixed

- Use correct extension directory name [#129](https://github.com/jupyterlite/terminal/pull/129) ([@ianthomas23](https://github.com/ianthomas23))

### Maintenance and upkeep improvements

- Prepare for 1.6.1 release [#130](https://github.com/jupyterlite/terminal/pull/130) ([@ianthomas23](https://github.com/ianthomas23))
- Improve robustness of ui tests [#128](https://github.com/jupyterlite/terminal/pull/128) ([@ianthomas23](https://github.com/ianthomas23))
- Add more git2cpp tests [#127](https://github.com/jupyterlite/terminal/pull/127) ([@ianthomas23](https://github.com/ianthomas23))
- Bump actions/setup-python from 6 to 7 in the actions group [#126](https://github.com/jupyterlite/terminal/pull/126) ([@ianthomas23](https://github.com/ianthomas23))

### Contributors to this release

The following people contributed discussions, new ideas, code and documentation contributions, and review.
See [our definition of contributors](https://github-activity.readthedocs.io/en/latest/use/#how-does-this-tool-define-contributions-in-the-reports).

([GitHub contributors page for this release](https://github.com/jupyterlite/terminal/graphs/contributors?from=2026-07-17&to=2026-08-05&type=c))

@ianthomas23 ([activity](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Aianthomas23+updated%3A2026-07-17..2026-08-05&type=Issues))

## 1.6.0

JupyterLite Terminal 1.6.0 adds a new [coincident](https://github.com/WebReflection/coincident) web worker which is used in deployments that are served cross-origin isolated, otherwise the default [comlink](https://github.com/googlechromelabs/comlink) web worker is used. The coincident web worker uses SharedArrayBuffer to access the JupyterLite shared drive whereas the comlink web worker uses the Service Worker. The JupyterLite `pyodide` and `xeus` kernels work in the same way. You can check which web worker is being used via `cockle-config --worker` or `cockle-config -w`. There is no functional change here for users of the JupyterLite terminal, but downstream developers who are inheriting from and modifying these libraries may have to make changes to support the choice of web worker.

The synchronous stdin options are kept separate to the choice of web worker. This means that the coincident worker supports stdin via both SharedArrayBuffer and Service Worker whereas the comlink worker only supports it via Service Worker.

([Full Changelog](https://github.com/jupyterlite/terminal/compare/v1.5.1...707b17c19f702583fca0c91a0ceb1342b3f27091))

### Enhancements made

- Implement shared drive using `SharedArrayBuffer` [#124](https://github.com/jupyterlite/terminal/pull/124) ([@ianthomas23](https://github.com/ianthomas23), [@juntyr](https://github.com/juntyr))

### Maintenance and upkeep improvements

- Prepare for 1.6.0 release [#125](https://github.com/jupyterlite/terminal/pull/125) ([@ianthomas23](https://github.com/ianthomas23))
- Switch from `jupyterlab-builder` to `jupyter-builder` [#123](https://github.com/jupyterlite/terminal/pull/123) ([@ianthomas23](https://github.com/ianthomas23))

### Contributors to this release

The following people contributed discussions, new ideas, code and documentation contributions, and review.
See [our definition of contributors](https://github-activity.readthedocs.io/en/latest/use/#how-does-this-tool-define-contributions-in-the-reports).

([GitHub contributors page for this release](https://github.com/jupyterlite/terminal/graphs/contributors?from=2026-06-25&to=2026-07-17&type=c))

@ianthomas23 ([activity](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Aianthomas23+updated%3A2026-06-25..2026-07-17&type=Issues)) | @juntyr ([activity](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Ajuntyr+updated%3A2026-06-25..2026-07-17&type=Issues))

## 1.5.1

JupyterLite Terminal 1.5.1 is a bug fix release to correctly support use of JupyterLite 0.7 and 0.8 in downstream projects.

([Full Changelog](https://github.com/jupyterlite/terminal/compare/v1.5.0...72c8d93e89a9fdd52d698463a71b3ff4368e52b6))

### Bugs fixed

- Support both 0.7 and 0.8 jupyterlite npm packages [#121](https://github.com/jupyterlite/terminal/pull/121) ([@ianthomas23](https://github.com/ianthomas23))

### Maintenance and upkeep improvements

- Prepare for 1.5.1 release [#122](https://github.com/jupyterlite/terminal/pull/122) ([@ianthomas23](https://github.com/ianthomas23))

### Contributors to this release

The following people contributed discussions, new ideas, code and documentation contributions, and review.
See [our definition of contributors](https://github-activity.readthedocs.io/en/latest/use/#how-does-this-tool-define-contributions-in-the-reports).

([GitHub contributors page for this release](https://github.com/jupyterlite/terminal/graphs/contributors?from=2026-06-24&to=2026-06-25&type=c))

@ianthomas23 ([activity](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Aianthomas23+updated%3A2026-06-24..2026-06-25&type=Issues))

## 1.5.0

JupyterLite Terminal 1.5.0 adds JupyterLab commands so that terminal commands can be run programmatically from JupyterLab, and updates to Cockle 1.6.0.

([Full Changelog](https://github.com/jupyterlite/terminal/compare/v1.4.1...028e74b0ee547ed84aab112c930303c372cabca8))

### Enhancements made

- Update to cockle 1.6.0 [#118](https://github.com/jupyterlite/terminal/pull/118) ([@ianthomas23](https://github.com/ianthomas23))
- Support ability to subclass `TerminalAPIClient` to `createShell` [#116](https://github.com/jupyterlite/terminal/pull/116) ([@ianthomas23](https://github.com/ianthomas23))
- Update to cockle 1.5.2-a0 [#112](https://github.com/jupyterlite/terminal/pull/112) ([@ianthomas23](https://github.com/ianthomas23))
- Add JupyterLab commands for programmatic use [#110](https://github.com/jupyterlite/terminal/pull/110) ([@jtpio](https://github.com/jtpio), [@ianthomas23](https://github.com/ianthomas23))

### Maintenance and upkeep improvements

- Prepare for 1.5.0 release [#120](https://github.com/jupyterlite/terminal/pull/120) ([@ianthomas23](https://github.com/ianthomas23))
- Bump the actions group with 2 updates [#119](https://github.com/jupyterlite/terminal/pull/119) ([@ianthomas23](https://github.com/ianthomas23))
- Add eslint sort imports rule [#117](https://github.com/jupyterlite/terminal/pull/117) ([@ianthomas23](https://github.com/ianthomas23))
- Allow jupyterlite-core 0.8.0 [#113](https://github.com/jupyterlite/terminal/pull/113) ([@jtpio](https://github.com/jtpio), [@ianthomas23](https://github.com/ianthomas23))
- Bump Galata and Playwright [#111](https://github.com/jupyterlite/terminal/pull/111) ([@jtpio](https://github.com/jtpio), [@ianthomas23](https://github.com/ianthomas23))

### Contributors to this release

The following people contributed discussions, new ideas, code and documentation contributions, and review.
See [our definition of contributors](https://github-activity.readthedocs.io/en/latest/use/#how-does-this-tool-define-contributions-in-the-reports).

([GitHub contributors page for this release](https://github.com/jupyterlite/terminal/graphs/contributors?from=2026-05-14&to=2026-06-24&type=c))

@ianthomas23 ([activity](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Aianthomas23+updated%3A2026-05-14..2026-06-24&type=Issues)) | @jtpio ([activity](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Ajtpio+updated%3A2026-05-14..2026-06-24&type=Issues))

## 1.4.1

This is a bug fix release to fix the use of backspace in WebAssembly commands, in particular `nano` and `vim`.

([Full Changelog](https://github.com/jupyterlite/terminal/compare/v1.4.0...7c1ca54de9049c2c2b151e56683a495793e6273f))

### Maintenance and upkeep improvements

- Update to cockle 1.5.1 [#109](https://github.com/jupyterlite/terminal/pull/109) ([@ianthomas23](https://github.com/ianthomas23))
- Remove pyodide kernel from demo deployments [#108](https://github.com/jupyterlite/terminal/pull/108) ([@ianthomas23](https://github.com/ianthomas23))

### Contributors to this release

The following people contributed discussions, new ideas, code and documentation contributions, and review.
See [our definition of contributors](https://github-activity.readthedocs.io/en/latest/use/#how-does-this-tool-define-contributions-in-the-reports).

([GitHub contributors page for this release](https://github.com/jupyterlite/terminal/graphs/contributors?from=2026-05-06&to=2026-05-14&type=c))

@ianthomas23 ([activity](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Aianthomas23+updated%3A2026-05-06..2026-05-14&type=Issues))

## 1.4.0

This release updates `cockle` to 1.5.0, which adds new commands `du` and `unset`, implements line vs character buffering on stdin, and introduces a yes/no prompt before displaying a large number of tab completion options. For the full `cockle` changelog see [cockle releases](https://github.com/jupyterlite/cockle/releases).

([Full Changelog](https://github.com/jupyterlite/terminal/compare/v1.3.1...60d79a545a30d902020df8839dc9e88261a4ddc1))

### Maintenance and upkeep improvements

- Update to cockle 1.5.0 [#107](https://github.com/jupyterlite/terminal/pull/107) ([@ianthomas23](https://github.com/ianthomas23))
- Fix UI tests by requesting correct file format [#106](https://github.com/jupyterlite/terminal/pull/106) ([@ianthomas23](https://github.com/ianthomas23))
- Bump the actions group with 2 updates [#104](https://github.com/jupyterlite/terminal/pull/104) ([@ianthomas23](https://github.com/ianthomas23))
- Bump the actions group across 1 directory with 2 updates [#103](https://github.com/jupyterlite/terminal/pull/103) ([@ianthomas23](https://github.com/ianthomas23))

### Contributors to this release

The following people contributed discussions, new ideas, code and documentation contributions, and review.
See [our definition of contributors](https://github-activity.readthedocs.io/en/latest/use/#how-does-this-tool-define-contributions-in-the-reports).

([GitHub contributors page for this release](https://github.com/jupyterlite/terminal/graphs/contributors?from=2026-03-25&to=2026-05-06&type=c))

@ianthomas23 ([activity](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Aianthomas23+updated%3A2026-03-25..2026-05-06&type=Issues))

## 1.3.1

This is a bug fix release updating to `cockle 1.4.1` to include two bug fixes:

- Use comma to separate multiple channels in COCKLE_WASM_EXTRA_CHANNEL env var https://github.com/jupyterlite/cockle/pull/293
- Keep arguments with wildcards if filename expansion has no matches https://github.com/jupyterlite/cockle/pull/291

([Full Changelog](https://github.com/jupyterlite/terminal/compare/v1.3.0...392a182881e2c08ba3564fc536a5f7d53b9ed24b))

### Maintenance and upkeep improvements

- Avoid jupyterlite 0.7.4 [#102](https://github.com/jupyterlite/terminal/pull/102) ([@ianthomas23](https://github.com/ianthomas23))
- Run main CI on weekly schedule, and on demand via `workflow_dispatch` [#100](https://github.com/jupyterlite/terminal/pull/100) ([@ianthomas23](https://github.com/ianthomas23))
- Update to cockle 1.4.1 [#99](https://github.com/jupyterlite/terminal/pull/99) ([@ianthomas23](https://github.com/ianthomas23))
- Bump the actions group with 2 updates [#98](https://github.com/jupyterlite/terminal/pull/98) ([@ianthomas23](https://github.com/ianthomas23))

### Contributors to this release

The following people contributed discussions, new ideas, code and documentation contributions, and review.
See [our definition of contributors](https://github-activity.readthedocs.io/en/latest/use/#how-does-this-tool-define-contributions-in-the-reports).

([GitHub contributors page for this release](https://github.com/jupyterlite/terminal/graphs/contributors?from=2026-03-02&to=2026-03-25&type=c))

@ianthomas23 ([activity](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Aianthomas23+updated%3A2026-03-02..2026-03-25&type=Issues))

## 1.3.0

This release updates `cockle` to 1.4.0 which switches from using WebAssembly command packages built using Emscripten 3.1.73 to Emscripten 4.0.9 that are available on the emscripten-forge-4x channel.

([Full Changelog](https://github.com/jupyterlite/terminal/compare/v1.2.0...4442dc4d566a8accb49163bfa33059e5dfe9f3bc))

### Maintenance and upkeep improvements

- Update README for 1.3.0 release [#97](https://github.com/jupyterlite/terminal/pull/97) ([@ianthomas23](https://github.com/ianthomas23))
- Add basic git2cpp tests [#96](https://github.com/jupyterlite/terminal/pull/96) ([@ianthomas23](https://github.com/ianthomas23))
- Update to cockle 1.4.0 [#95](https://github.com/jupyterlite/terminal/pull/95) ([@ianthomas23](https://github.com/ianthomas23))
- Update snapshots bot checkout and permission check [#94](https://github.com/jupyterlite/terminal/pull/94) ([@martinRenou](https://github.com/martinRenou), [@ianthomas23](https://github.com/ianthomas23))
- Fix dependabot label [#92](https://github.com/jupyterlite/terminal/pull/92) ([@ianthomas23](https://github.com/ianthomas23))
- Bump the actions group with 3 updates [#91](https://github.com/jupyterlite/terminal/pull/91) ([@ianthomas23](https://github.com/ianthomas23))
- Bump the actions group with 7 updates [#90](https://github.com/jupyterlite/terminal/pull/90) ([@ianthomas23](https://github.com/ianthomas23))
- Add dependabot for github actions [#89](https://github.com/jupyterlite/terminal/pull/89) ([@ianthomas23](https://github.com/ianthomas23))
- Update README following 1.2.0 release [#88](https://github.com/jupyterlite/terminal/pull/88) ([@ianthomas23](https://github.com/ianthomas23))

### Contributors to this release

The following people contributed discussions, new ideas, code and documentation contributions, and review.
See [our definition of contributors](https://github-activity.readthedocs.io/en/latest/use/#how-does-this-tool-define-contributions-in-the-reports).

([GitHub contributors page for this release](https://github.com/jupyterlite/terminal/graphs/contributors?from=2025-12-03&to=2026-03-02&type=c))

@ianthomas23 ([activity](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Aianthomas23+updated%3A2025-12-03..2026-03-02&type=Issues)) | @martinRenou ([activity](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3AmartinRenou+updated%3A2025-12-03..2026-03-02&type=Issues))

## 1.2.0

This release updates to `jupyterlite 0.7.0` and `cockle 1.3.0`. The latter includes a fix for a significant bug when using the service worker for `stdin` when running interactive commands such as `vim`. For full details see the [Cockle changelog](https://github.com/jupyterlite/cockle/blob/main/CHANGELOG.md#130).

([Full Changelog](https://github.com/jupyterlite/terminal/compare/v1.1.0...a9285fb3d615280f3d62502ff86e18a7ed874ec8))

### Enhancements made

- Update cockle from 1.2.0 to 1.3.0 [#85](https://github.com/jupyterlite/terminal/pull/85) ([@ianthomas23](https://github.com/ianthomas23))
- Add git2cpp to deployment [#76](https://github.com/jupyterlite/terminal/pull/76) ([@ianthomas23](https://github.com/ianthomas23))

### Maintenance and upkeep improvements

- Update to jupyterlite 0.7.0 [#87](https://github.com/jupyterlite/terminal/pull/87) ([@ianthomas23](https://github.com/ianthomas23))
- Make ui-tests more robust [#86](https://github.com/jupyterlite/terminal/pull/86) ([@ianthomas23](https://github.com/ianthomas23))
- Add python 3.14, remove 3.9 [#84](https://github.com/jupyterlite/terminal/pull/84) ([@ianthomas23](https://github.com/ianthomas23))
- Enforce type imports [#82](https://github.com/jupyterlite/terminal/pull/82) ([@ianthomas23](https://github.com/ianthomas23))
- Update to jupyterlite 0.7.0rc0 and jupyterlab 4.5.0 [#81](https://github.com/jupyterlite/terminal/pull/81) ([@ianthomas23](https://github.com/ianthomas23))

### Documentation improvements

- Update README for 1.1.0 release [#80](https://github.com/jupyterlite/terminal/pull/80) ([@ianthomas23](https://github.com/ianthomas23))

### Contributors to this release

([GitHub contributors page for this release](https://github.com/jupyterlite/terminal/graphs/contributors?from=2025-10-27&to=2025-12-03&type=c))

[@github-actions](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Agithub-actions+updated%3A2025-10-27..2025-12-03&type=Issues) | [@ianthomas23](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Aianthomas23+updated%3A2025-10-27..2025-12-03&type=Issues)

## 1.1.0

This updates from `cockle` 1.0.0 to 1.2.0 bringing the following enhancements:

- Support `termios` settings in `JavaScript` and `External` commands.
- New environment variable `COCKLE_DARK_MODE` to indicate if terminal is currently dark or light mode.
- Include `shellId` in all run and tab completion contexts.
- Various improvements to tab completion.

For full details see the [Cockle changelog](https://github.com/jupyterlite/cockle/blob/main/CHANGELOG.md).

([Full Changelog](https://github.com/jupyterlite/terminal/compare/v1.0.1...dee237ce758e2bbfba208a6a9cffa55b4d95c61a))

### Enhancements made

- Update to cockle 1.2.0 [#77](https://github.com/jupyterlite/terminal/pull/77) ([@ianthomas23](https://github.com/ianthomas23))
- Pass on themeChanged boolean to cockle [#75](https://github.com/jupyterlite/terminal/pull/75) ([@ianthomas23](https://github.com/ianthomas23))
- Add terminalDisposed Signal to ILiteTerminalAPIClient [#74](https://github.com/jupyterlite/terminal/pull/74) ([@ianthomas23](https://github.com/ianthomas23))
- Support use of `lite_dir` when deploying [#70](https://github.com/jupyterlite/terminal/pull/70) ([@ianthomas23](https://github.com/ianthomas23))

### Maintenance and upkeep improvements

- Update to cockle 1.1.0 [#72](https://github.com/jupyterlite/terminal/pull/72) ([@ianthomas23](https://github.com/ianthomas23))
- Add github action containing link to Read the Docs PR preview [#71](https://github.com/jupyterlite/terminal/pull/71) ([@ianthomas23](https://github.com/ianthomas23))
- Remove use of vercel for demo deployment [#69](https://github.com/jupyterlite/terminal/pull/69) ([@ianthomas23](https://github.com/ianthomas23))

### Documentation improvements

- Add log and favicon to docs [#73](https://github.com/jupyterlite/terminal/pull/73) ([@ianthomas23](https://github.com/ianthomas23))
- Add infrastructure for project docs [#68](https://github.com/jupyterlite/terminal/pull/68) ([@ianthomas23](https://github.com/ianthomas23))
- Update docs for 1.0.1 release [#66](https://github.com/jupyterlite/terminal/pull/66) ([@ianthomas23](https://github.com/ianthomas23))

### Contributors to this release

([GitHub contributors page for this release](https://github.com/jupyterlite/terminal/graphs/contributors?from=2025-09-03&to=2025-10-27&type=c))

[@github-actions](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Agithub-actions+updated%3A2025-09-03..2025-10-27&type=Issues) | [@ianthomas23](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Aianthomas23+updated%3A2025-09-03..2025-10-27&type=Issues) | [@jtpio](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Ajtpio+updated%3A2025-09-03..2025-10-27&type=Issues) | [@vercel](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Avercel+updated%3A2025-09-03..2025-10-27&type=Issues)

## 1.0.1

This is a maintenance release to support JupyterLite 0.7 as well as 0.6.

([Full Changelog](https://github.com/jupyterlite/terminal/compare/v1.0.0...84fedfaec1965a7d1ebac77b69c0543a63199495))

### Maintenance and upkeep improvements

- Run CI on earliest and latest supported jupyterlite-core [#65](https://github.com/jupyterlite/terminal/pull/65) ([@ianthomas23](https://github.com/ianthomas23))
- Allow for JupyterLite 0.7 pre-releases [#64](https://github.com/jupyterlite/terminal/pull/64) ([@jtpio](https://github.com/jtpio))

### Contributors to this release

([GitHub contributors page for this release](https://github.com/jupyterlite/terminal/graphs/contributors?from=2025-08-11&to=2025-09-03&type=c))

[@ianthomas23](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Aianthomas23+updated%3A2025-08-11..2025-09-03&type=Issues) | [@jtpio](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Ajtpio+updated%3A2025-08-11..2025-09-03&type=Issues) | [@vercel](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Avercel+updated%3A2025-08-11..2025-09-03&type=Issues)

## 1.0.0

This is a major release introducing support for tab completion in built-in, external and javascript commands via `CommandArguments` classes. There are also new built-in commands `false`, `true`, `help` and `which`, and support for handling theme changes.

The changes in external commands, command contexts and command argument classes are backwards incompatible, hence the major version bump.

([Full Changelog](https://github.com/jupyterlite/terminal/compare/v0.2.2...07f77bd4f3c69d409cc668381cd613a87c5542e5))

### Enhancements made

- Update to cockle 1.0.0 [#63](https://github.com/jupyterlite/terminal/pull/63) ([@ianthomas23](https://github.com/ianthomas23))
- Pass on theme change to cockle [#62](https://github.com/jupyterlite/terminal/pull/62) ([@ianthomas23](https://github.com/ianthomas23))

### Contributors to this release

([GitHub contributors page for this release](https://github.com/jupyterlite/terminal/graphs/contributors?from=2025-06-27&to=2025-08-11&type=c))

[@ianthomas23](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Aianthomas23+updated%3A2025-06-27..2025-08-11&type=Issues) | [@vercel](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Avercel+updated%3A2025-06-27..2025-08-11&type=Issues)

## 0.2.2

This release adds support for the `less` command (with limitations), various enhancements to external commands (TypeScript commands that run in the main UI thread), and initial support to determine the terminal background color to identify dark mode.

([Full Changelog](https://github.com/jupyterlite/terminal/compare/v0.2.1...5c8447f9b3c8a147b829d8e83fa8145f628cc9f0))

### Enhancements made

- Update to cockle 0.1.2 [#61](https://github.com/jupyterlite/terminal/pull/61) ([@ianthomas23](https://github.com/ianthomas23))

### Bugs fixed

- Revert PR 57 [#58](https://github.com/jupyterlite/terminal/pull/58) ([@ianthomas23](https://github.com/ianthomas23))
- Disable jupyterlab's terminal-manager extension [#57](https://github.com/jupyterlite/terminal/pull/57) ([@ianthomas23](https://github.com/ianthomas23))

### Maintenance and upkeep improvements

- Add UI tests for `nano` and `vim` commands [#60](https://github.com/jupyterlite/terminal/pull/60) ([@ianthomas23](https://github.com/ianthomas23))

### Contributors to this release

([GitHub contributors page for this release](https://github.com/jupyterlite/terminal/graphs/contributors?from=2025-06-09&to=2025-06-27&type=c))

[@ianthomas23](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Aianthomas23+updated%3A2025-06-09..2025-06-27&type=Issues) | [@jtpio](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Ajtpio+updated%3A2025-06-09..2025-06-27&type=Issues) | [@vercel](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Avercel+updated%3A2025-06-09..2025-06-27&type=Issues)

## 0.2.1

This is a bug fix release to fix bugs in URLs and the use of ServiceWorker for `stdin` from `cockle 0.1.1`.

([Full Changelog](https://github.com/jupyterlite/terminal/compare/v0.2.0...4a27983d45168a80eff58c4be27b606db6874088))

### Maintenance and upkeep improvements

- Bump cockle to 0.1.1 [#56](https://github.com/jupyterlite/terminal/pull/56) ([@ianthomas23](https://github.com/ianthomas23))

### Contributors to this release

([GitHub contributors page for this release](https://github.com/jupyterlite/terminal/graphs/contributors?from=2025-06-04&to=2025-06-09&type=c))

[@ianthomas23](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Aianthomas23+updated%3A2025-06-04..2025-06-09&type=Issues)

## 0.2.0

This release is a significant rewrite to work with JupyterLite 0.6.0 and to add support for using the JupyterLite ServiceWorker to provide `stdin` whilst commands are running, as an alternative to the existing SharedArrayBuffer implementation. Use of a ServiceWorker means it is no longer necessary to serve the terminal extension using cross-origin headers.

If served with cross-origin headers both the SharedArrayBuffer and ServiceWorker stdin implementations will be available, with SharedArrayBuffer used by default. The user can switch between them at runtime using the shell command `cockle-config -s`.

([Full Changelog](https://github.com/jupyterlite/terminal/compare/312424ac...9b840f74385fda59b84fe68086a11bfb51e08a3c))

### Enhancements made

- Update to cockle 0.1.0 [#55](https://github.com/jupyterlite/terminal/pull/55) ([@ianthomas23](https://github.com/ianthomas23))
- Add experimental support for registering external commands [#54](https://github.com/jupyterlite/terminal/pull/54) ([@ianthomas23](https://github.com/ianthomas23))
- Implement extension using `ITerminalAPIClient` [#53](https://github.com/jupyterlite/terminal/pull/53) ([@ianthomas23](https://github.com/ianthomas23))
- Support use of service worker to handle stdin [#51](https://github.com/jupyterlite/terminal/pull/51) ([@ianthomas23](https://github.com/ianthomas23))
- Rewrite as JupyterLab frontend plugin [#49](https://github.com/jupyterlite/terminal/pull/49) ([@ianthomas23](https://github.com/ianthomas23))
- Update to cockle 0.0.18 to support nano and sed commands [#48](https://github.com/jupyterlite/terminal/pull/48) ([@ianthomas23](https://github.com/ianthomas23))

### Maintenance and upkeep improvements

- Update to jupyterlite 0.6.0 [#52](https://github.com/jupyterlite/terminal/pull/52) ([@ianthomas23](https://github.com/ianthomas23))
- Remove micromamba pin in CI [#50](https://github.com/jupyterlite/terminal/pull/50) ([@ianthomas23](https://github.com/ianthomas23))

### Contributors to this release

([GitHub contributors page for this release](https://github.com/jupyterlite/terminal/graphs/contributors?from=2025-02-26&to=2025-06-04&type=c))

[@ianthomas23](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Aianthomas23+updated%3A2025-02-26..2025-06-04&type=Issues) | [@jtpio](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Ajtpio+updated%3A2025-02-26..2025-06-04&type=Issues) | [@vercel](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Avercel+updated%3A2025-02-26..2025-06-04&type=Issues)

## 0.2.0a0

([Full Changelog](https://github.com/jupyterlite/terminal/compare/v0.1.6...24a17cd549c024b9f7325c11012c92c70ba6d038))

### Enhancements made

- Rewrite as JupyterLab frontend plugin [#49](https://github.com/jupyterlite/terminal/pull/49) ([@ianthomas23](https://github.com/ianthomas23))
- Update to cockle 0.0.18 to support nano and sed commands [#48](https://github.com/jupyterlite/terminal/pull/48) ([@ianthomas23](https://github.com/ianthomas23))

### Maintenance and upkeep improvements

- Remove micromamba pin in CI [#50](https://github.com/jupyterlite/terminal/pull/50) ([@ianthomas23](https://github.com/ianthomas23))

### Contributors to this release

([GitHub contributors page for this release](https://github.com/jupyterlite/terminal/graphs/contributors?from=2025-02-26&to=2025-05-19&type=c))

[@ianthomas23](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Aianthomas23+updated%3A2025-02-26..2025-05-19&type=Issues) | [@jtpio](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Ajtpio+updated%3A2025-02-26..2025-05-19&type=Issues) | [@vercel](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Avercel+updated%3A2025-02-26..2025-05-19&type=Issues)

## 0.1.6

([Full Changelog](https://github.com/jupyterlite/terminal/compare/v0.1.5...a3ffc6b6c3c9dfdd3d4920ae7f76435f3d0bc9f3))

### Enhancements made

- Build and use own shell web worker using DriveFS [#47](https://github.com/jupyterlite/terminal/pull/47) ([@ianthomas23](https://github.com/ianthomas23))

### Contributors to this release

([GitHub contributors page for this release](https://github.com/jupyterlite/terminal/graphs/contributors?from=2025-02-05&to=2025-02-26&type=c))

[@ianthomas23](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Aianthomas23+updated%3A2025-02-05..2025-02-26&type=Issues)

## 0.1.5

([Full Changelog](https://github.com/jupyterlite/terminal/compare/v0.1.4...02b85a5ca55ecdbe855deffafd4e3188f9f7395b))

### Enhancements made

- Implement terminal shutdown [#41](https://github.com/jupyterlite/terminal/pull/41) ([@ianthomas23](https://github.com/ianthomas23))
- Rename Terminals to TerminalManager [#40](https://github.com/jupyterlite/terminal/pull/40) ([@ianthomas23](https://github.com/ianthomas23))
- Update to jupyterlite 0.5.0 and jupyterlab 4.3.4 [#39](https://github.com/jupyterlite/terminal/pull/39) ([@ianthomas23](https://github.com/ianthomas23))

### Maintenance and upkeep improvements

- Update to cockle 0.0.15 [#45](https://github.com/jupyterlite/terminal/pull/45) ([@ianthomas23](https://github.com/ianthomas23))
- Update to cockle 0.0.13 [#38](https://github.com/jupyterlite/terminal/pull/38) ([@ianthomas23](https://github.com/ianthomas23))

### Contributors to this release

([GitHub contributors page for this release](https://github.com/jupyterlite/terminal/graphs/contributors?from=2024-12-13&to=2025-02-05&type=c))

[@ianthomas23](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Aianthomas23+updated%3A2024-12-13..2025-02-05&type=Issues) | [@vercel](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Avercel+updated%3A2024-12-13..2025-02-05&type=Issues)

## 0.1.4

([Full Changelog](https://github.com/jupyterlite/terminal/compare/v0.1.3...b314c09e9c24ef9c1ea881022724edfe27a66bf4))

### Enhancements made

- Update to cockle 0.0.12, adding tree and vim commands [#37](https://github.com/jupyterlite/terminal/pull/37) ([@ianthomas23](https://github.com/ianthomas23))
- Add some file system tests [#34](https://github.com/jupyterlite/terminal/pull/34) ([@ianthomas23](https://github.com/ianthomas23))
- Add some playwright ui tests [#33](https://github.com/jupyterlite/terminal/pull/33) ([@ianthomas23](https://github.com/ianthomas23))

### Contributors to this release

([GitHub contributors page for this release](https://github.com/jupyterlite/terminal/graphs/contributors?from=2024-10-29&to=2024-12-13&type=c))

[@ianthomas23](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Aianthomas23+updated%3A2024-10-29..2024-12-13&type=Issues) | [@jtpio](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Ajtpio+updated%3A2024-10-29..2024-12-13&type=Issues) | [@vercel](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Avercel+updated%3A2024-10-29..2024-12-13&type=Issues)

## 0.1.3

([Full Changelog](https://github.com/jupyterlite/terminal/compare/v0.1.2...8f8a93f74b9dfd29775badf53e9dbd67406e2213))

### Enhancements made

- Support use of em-forge wasm files in standalone JupyterLite deployment [#31](https://github.com/jupyterlite/terminal/pull/31) ([@ianthomas23](https://github.com/ianthomas23))

### Contributors to this release

([GitHub contributors page for this release](https://github.com/jupyterlite/terminal/graphs/contributors?from=2024-10-23&to=2024-10-29&type=c))

[@ianthomas23](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Aianthomas23+updated%3A2024-10-23..2024-10-29&type=Issues)

## 0.1.2

([Full Changelog](https://github.com/jupyterlite/terminal/compare/v0.1.1...03a24763b3e14e04fe09373b8ed0f2ee040b729f))

### Enhancements made

- Update to cockle 0.0.10 [#30](https://github.com/jupyterlite/terminal/pull/30) ([@ianthomas23](https://github.com/ianthomas23))
- Obtain wasm packages from emscripten-forge when building deployment [#27](https://github.com/jupyterlite/terminal/pull/27) ([@ianthomas23](https://github.com/ianthomas23))

### Maintenance and upkeep improvements

- Add config files to deploy to Vercel with the COOP / COEP headers [#28](https://github.com/jupyterlite/terminal/pull/28) ([@jtpio](https://github.com/jtpio))

### Documentation improvements

- Update link to the demo, add demo files [#29](https://github.com/jupyterlite/terminal/pull/29) ([@jtpio](https://github.com/jtpio))
- Add use of static-handler to README [#26](https://github.com/jupyterlite/terminal/pull/26) ([@ianthomas23](https://github.com/ianthomas23))
- Update readme with screenshot and extra http headers [#25](https://github.com/jupyterlite/terminal/pull/25) ([@ianthomas23](https://github.com/ianthomas23))
- Add better screenshot [#24](https://github.com/jupyterlite/terminal/pull/24) ([@ianthomas23](https://github.com/ianthomas23))

### Contributors to this release

([GitHub contributors page for this release](https://github.com/jupyterlite/terminal/graphs/contributors?from=2024-09-16&to=2024-10-23&type=c))

[@ianthomas23](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Aianthomas23+updated%3A2024-09-16..2024-10-23&type=Issues) | [@jtpio](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Ajtpio+updated%3A2024-09-16..2024-10-23&type=Issues) | [@vercel](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Avercel+updated%3A2024-09-16..2024-10-23&type=Issues)

## 0.1.1

([Full Changelog](https://github.com/jupyterlite/terminal/compare/v0.1.0...f730b658ac11ee7299f697bb81781e2746c83655))

### Enhancements made

- Remove WebWorker code that is now in cockle [#21](https://github.com/jupyterlite/terminal/pull/21) ([@ianthomas23](https://github.com/ianthomas23))
- Replace postMessage from webworker with comlink callback [#16](https://github.com/jupyterlite/terminal/pull/16) ([@ianthomas23](https://github.com/ianthomas23))
- Use WASM commands running in webworker [#15](https://github.com/jupyterlite/terminal/pull/15) ([@ianthomas23](https://github.com/ianthomas23))

### Bugs fixed

- Fix listing of terminals [#11](https://github.com/jupyterlite/terminal/pull/11) ([@jtpio](https://github.com/jtpio))

### Maintenance and upkeep improvements

- Update jupyterlite to 0.4.0 and cockle to 0.0.5 [#18](https://github.com/jupyterlite/terminal/pull/18) ([@ianthomas23](https://github.com/ianthomas23))
- Support JupyterLite 0.4.0 packages [#14](https://github.com/jupyterlite/terminal/pull/14) ([@jtpio](https://github.com/jtpio))

### Documentation improvements

- Add JupyterLite badge to the README [#10](https://github.com/jupyterlite/terminal/pull/10) ([@jtpio](https://github.com/jtpio))
- Add workflow for deploying a demo to GitHub Pages [#9](https://github.com/jupyterlite/terminal/pull/9) ([@jtpio](https://github.com/jtpio))

### Contributors to this release

([GitHub contributors page for this release](https://github.com/jupyterlite/terminal/graphs/contributors?from=2024-05-29&to=2024-09-16&type=c))

[@ianthomas23](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Aianthomas23+updated%3A2024-05-29..2024-09-16&type=Issues) | [@jtpio](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Ajtpio+updated%3A2024-05-29..2024-09-16&type=Issues)

## 0.1.0

([Full Changelog](https://github.com/jupyterlite/terminal/compare/1076c3fb09302a306d7084f72d2fb58ead8adc84...b3ae8d8409eaa8d883ad52eb829016951001790b))

### Enhancements made

- Add missing dependencies and handling of terminal clients [#2](https://github.com/jupyterlite/terminal/pull/2) ([@jtpio](https://github.com/jtpio))
- Skip the browser check for now [#1](https://github.com/jupyterlite/terminal/pull/1) ([@jtpio](https://github.com/jtpio))

### Maintenance and upkeep improvements

- Reset version for initial release [#8](https://github.com/jupyterlite/terminal/pull/8) ([@jtpio](https://github.com/jtpio))
- Rename package to `@jupyterlite/terminal` [#7](https://github.com/jupyterlite/terminal/pull/7) ([@jtpio](https://github.com/jtpio))

### Contributors to this release

([GitHub contributors page for this release](https://github.com/jupyterlite/terminal/graphs/contributors?from=2024-05-16&to=2024-05-29&type=c))

[@jtpio](https://github.com/search?q=repo%3Ajupyterlite%2Fterminal+involves%3Ajtpio+updated%3A2024-05-16..2024-05-29&type=Issues)
