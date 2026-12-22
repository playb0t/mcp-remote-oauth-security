"""Static comparison of mcp-remote registry tarballs along five chains of neighbouring releases.

Each chain starts and ends at a release that ran on the bench; the releases between them did not.
The script downloads each tarball from the npm registry, checks its SHA-512 against the registry
integrity value, extracts it as data and reads the main bundle as text only. Nothing from the
packages is imported or executed. It writes analysis.json into the output directory;
build_entry.py turns that file into the published data files.

Usage: python -I fetch_and_compare.py <inputs-dir> <output-dir>
"""
import base64
import datetime
import hashlib
import io
import json
import pathlib
import re
import sys
import tarfile
import urllib.request

CHAINS = [
    ["0.16.0", "0.16.1", "0.16.2", "0.16.3"],
    ["0.16.7", "0.16.8", "0.17.0", "0.17.1"],
    ["0.17.2", "0.17.3", "0.17.4"],
    ["0.17.4", "0.17.5", "0.18.0"],
    ["0.18.1", "0.18.2", "0.18.3"],
]
REGISTRY = "https://registry.npmjs.org/mcp-remote"
# Functions that carry the path from the WWW-Authenticate header to the metadata request, and
# connectToRemoteServer, which the 0.18.0 assessment names on the path from a 401 response to authorization.
PATH_FUNCS = ["handleOAuthUnauthorized", "auth", "authInternal", "extractWWWAuthenticateParams",
              "extractFieldFromWwwAuth", "discoverOAuthProtectedResourceMetadata", "fetchWithCorsRetry",
              "tryMetadataDiscovery", "discoverMetadataWithFallback", "selectResourceURL",
              "discoverOAuthServerInfo", "parseWWWAuthenticateHeader", "connectToRemoteServer"]
# The helper set compared in the release assessments of this repository.
ASSESSMENT_HELPERS = ["getServerUrlHash", "discoverOAuthProtectedResourceMetadata",
                      "discoverAuthorizationServerMetadata", "fetchAuthorizationServerMetadata",
                      "selectResourceURL", "setupOAuthCallbackServerWithLongPoll", "discoverOAuthServerInfo",
                      "openBrowser", "coordinatedFetch", "writeJsonFile", "saveClientInformation",
                      "saveCodeVerifier"]


def sha256(data):
    return hashlib.sha256(data).hexdigest()


def fetch(url):
    request = urllib.request.Request(url, headers={"User-Agent": "static-package-comparison"})
    with urllib.request.urlopen(request, timeout=120) as response:
        return response.read()


def body(lines, name):
    """A definition line at some indent up to the first later line that is exactly that indent plus '}'.

    The second hash is taken after the bundler's numbered names for caught errors (error51, error62)
    are replaced with one token, so a rebuild that only renumbers them compares equal."""
    head = re.compile(r"^(\s*)(?:export\s+)?(?:async\s+)?(?:function\s*\*?\s*)?" + re.escape(name) + r"\s*\(")
    found = []
    for i, line in enumerate(lines):
        match = head.match(line)
        if not match or line.rstrip().endswith(";"):
            continue
        indent = match.group(1)
        for j in range(i, len(lines)):
            if lines[j].rstrip("\r\n") == indent + "}":
                text = "".join(lines[i:j + 1]).encode("utf-8")
                renamed = re.sub(rb"\berror\d+\b", b"errorN", text)
                found.append({"line": i + 1, "lines": j - i + 1, "bytes": len(text), "sha256": sha256(text),
                              "sha256_generated_names_normalized": sha256(renamed)})
                break
    return found


def sections(text):
    """Hash of each source section of the bundle, keyed by the bundler's path comment."""
    out, name, buf = {}, "<head>", []
    for line in text.splitlines(keepends=True):
        if line.startswith("// ") and ("/" in line or line.strip().endswith(".json")) and not line.startswith("// @"):
            out.setdefault(name, []).append("".join(buf))
            name, buf = line.strip()[3:], []
        else:
            buf.append(line)
    out.setdefault(name, []).append("".join(buf))
    return {key: sha256(chr(0).join(parts).encode("utf-8")) for key, parts in out.items()}


def section_of(text, line_number):
    """The bundler path comment that precedes a line."""
    name = "<head>"
    for index, line in enumerate(text.splitlines(), start=1):
        if index > line_number:
            break
        if line.startswith("// ") and ("/" in line or line.strip().endswith(".json")) and not line.startswith("// @"):
            name = line.strip()[3:]
    return name


def safe_extract(raw, target):
    target.mkdir(parents=True, exist_ok=True)
    root = target.resolve()
    with tarfile.open(fileobj=io.BytesIO(raw), mode="r:gz") as archive:
        for member in archive.getmembers():
            if not (member.isfile() or member.isdir()):
                raise SystemExit(f"refused member type: {member.name}")
            destination = (target / member.name).resolve()
            if root not in destination.parents and destination != root:
                raise SystemExit(f"refused path: {member.name}")
        archive.extractall(target, filter="data")


def equal(a, b, name, field, key="sha256"):
    return bool(a[field][name]) and [x[key] for x in a[field][name]] == [x[key] for x in b[field][name]]


def main():
    inputs = pathlib.Path(sys.argv[1]).resolve()
    out = pathlib.Path(sys.argv[2]).resolve()
    out.mkdir(parents=True, exist_ok=True)
    now = lambda: datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    result = {"started_utc": now(), "registry": REGISTRY, "chains": CHAINS, "versions": {}, "pairs": {}}
    registry = json.loads(fetch(REGISTRY))
    result["registry_dist_tags"] = registry["dist-tags"]
    numeric = lambda v: tuple(int(p) for p in v.split("."))
    result["stable_release_times"] = {
        v: registry["time"][v]
        for v in sorted((v for v in registry["versions"] if re.fullmatch(r"\d+\.\d+\.\d+", v)), key=numeric)
        if (0, 1, 32) <= numeric(v) <= (0, 19, 0)}
    texts = {}
    for version in sorted({v for chain in CHAINS for v in chain}, key=lambda v: tuple(int(p) for p in v.split("."))):
        meta = registry["versions"][version]
        dist = meta["dist"]
        raw = fetch(dist["tarball"])
        sri = "sha512-" + base64.b64encode(hashlib.sha512(raw).digest()).decode()
        if sri != dist["integrity"]:
            raise SystemExit(f"{version}: integrity mismatch")
        folder = inputs / version
        if not folder.joinpath("package").is_dir():
            folder.mkdir(parents=True, exist_ok=True)
            (folder / pathlib.Path(dist["tarball"]).name).write_bytes(raw)
            safe_extract(raw, folder)
        package = folder / "package"
        chunk = max(package.joinpath("dist").glob("chunk-*.js"), key=lambda p: p.stat().st_size)
        text = chunk.read_bytes().decode("utf-8")
        lines = text.splitlines(keepends=True)
        files = {p.relative_to(package).as_posix(): sha256(p.read_bytes())
                 for p in sorted(package.rglob("*")) if p.is_file()}
        path_funcs = {name: body(lines, name) for name in PATH_FUNCS}
        texts[version] = {"sections": sections(text)}
        result["versions"][version] = {
            "npm_published_utc": registry["time"][version],
            "git_head": meta.get("gitHead"),
            "tarball_url": dist["tarball"],
            "tarball_bytes": len(raw),
            "tarball_sha256": sha256(raw),
            "tarball_sha512_sri": sri,
            "npm_integrity_verified": True,
            "main_chunk": chunk.name,
            "main_chunk_sha256": sha256(chunk.read_bytes()),
            "main_chunk_lines": len(lines),
            "sdk_paths": sorted(set(re.findall(r"@modelcontextprotocol\+[a-z]+@[\d.]+", text))),
            "sections_total": len(texts[version]["sections"]),
            "files": files,
            "path_funcs": path_funcs,
            "path_func_sections": {name: sorted({section_of(text, x["line"]) for x in found})
                                   for name, found in path_funcs.items()},
            "assessment_helpers": {name: body(lines, name) for name in ASSESSMENT_HELPERS},
        }
    for chain in CHAINS:
        for a, b in zip(chain, chain[1:]):
            va, vb = result["versions"][a], result["versions"][b]
            sa, sb = texts[a]["sections"], texts[b]["sections"]
            path_equal = {name: equal(va, vb, name, "path_funcs") for name in PATH_FUNCS}
            helper_equal = {name: equal(va, vb, name, "assessment_helpers") for name in ASSESSMENT_HELPERS}
            path_equal_normalized = {name: equal(va, vb, name, "path_funcs", "sha256_generated_names_normalized")
                                     for name in PATH_FUNCS}
            result["pairs"][f"{a}->{b}"] = {
                "path_funcs_equal": path_equal,
                "path_funcs_equal_count": sum(path_equal.values()),
                "path_funcs_equal_generated_names_normalized_count": sum(path_equal_normalized.values()),
                "path_funcs_same_lines": all([x["line"] for x in va["path_funcs"][n]] == [x["line"] for x in vb["path_funcs"][n]]
                                             for n in PATH_FUNCS),
                "assessment_helpers_equal": helper_equal,
                "assessment_helpers_equal_count": sum(helper_equal.values()),
                "sections_changed": sorted(k for k in set(sa) & set(sb) if sa[k] != sb[k]),
                "sections_only_in_a": sorted(set(sa) - set(sb)),
                "sections_only_in_b": sorted(set(sb) - set(sa)),
                "files_changed": sorted(k for k in set(va["files"]) & set(vb["files"]) if va["files"][k] != vb["files"][k]),
                "sdk_paths_equal": va["sdk_paths"] == vb["sdk_paths"],
            }
    result["finished_utc"] = now()
    (out / "analysis.json").write_bytes(json.dumps(result, indent=1, ensure_ascii=False).encode("utf-8"))
    print("dist-tags", result["registry_dist_tags"])
    for version, r in result["versions"].items():
        missing = [n for n in PATH_FUNCS if not r["path_funcs"][n]]
        doubled = [n for n in PATH_FUNCS if len(r["path_funcs"][n]) > 1]
        print(version, r["tarball_sha256"][:16], r["main_chunk"], "sdk", r["sdk_paths"], "| missing", missing, "| doubled", doubled)
    for pair, r in result["pairs"].items():
        print(pair, "path", r["path_funcs_equal_count"], "of", len(PATH_FUNCS), "normalized",
              r["path_funcs_equal_generated_names_normalized_count"], "same lines", r["path_funcs_same_lines"],
              "| helpers", r["assessment_helpers_equal_count"], "of", len(ASSESSMENT_HELPERS),
              "| sections changed", r["sections_changed"], "| +", r["sections_only_in_b"], "-", r["sections_only_in_a"],
              "| path not equal", [n for n, ok in r["path_funcs_equal"].items() if not ok])


if __name__ == "__main__":
    main()
