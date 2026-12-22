"""Build the data files, SUMMARY.json and MANIFEST.json of the F-01 versions entry.

Inputs: the analysis.json written by fetch_and_compare.py, and a folder with the GitHub REST API
records of two tags and two releases of punkpeye/mcp-remote, saved as tag-<v>.json
(git/ref/tags/v<v>), release-<v>.json (releases/tags/v<v>) and read-at.txt (the UTC time of the read).
The published data files are projections of those inputs; this script is the whole of that step.

Usage: python -I build_entry.py <analysis-json> <upstream-dir> <entry-dir> <repo-base-sha>
"""
import csv
import hashlib
import io
import json
import pathlib
import re
import shutil
import sys

analysis_path, upstream_dir, entry, repo_base = sys.argv[1:5]
entry = pathlib.Path(entry)
upstream_dir = pathlib.Path(upstream_dir)
here = pathlib.Path(__file__).resolve().parent
analysis = json.loads(pathlib.Path(analysis_path).read_text(encoding="utf-8"))
times = analysis["stable_release_times"]


def key(version):
    return tuple(int(part) for part in version.split("."))


in_range = sorted(times, key=key)
PATH_COUNT = len(next(iter(analysis["pairs"].values()))["path_funcs_equal"])

SOURCES = {
    "2026-10-09": "../research-2026-10-09/README.md",
    "2026-10-15": "../research-2026-10-15/README.md",
    "2026-11-03": "../research-2026-11-03/README.md",
    "2026-11-07": "../research-2026-11-07/README.md",
    "2026-11-14": "../research-2026-11-14/README.md",
    "2026-11-19": "../research-2026-11-19/README.md",
    "2026-11-27": "../research-2026-11-27/README.md",
    "2026-11-29": "../research-2026-11-29/README.md",
    "2026-12-04": "../research-2026-12-04/README.md",
    "2026-12-07": "../research-2026-12-07/README.md",
    "2026-12-09": "../research-2026-12-09/README.md",
    "2026-12-12": "../research-2026-12-12/README.md",
    "2026-12-17": "../research-2026-12-17/README.md",
    "2026-12-22": "README.md",
}
EARLIER_STATIC = {
    "0.16.1": "../research-2026-11-07/README.md",
    "0.16.2": "../research-2026-11-07/README.md",
    "0.17.3": "../research-2026-12-04-0173/README.md",
    "0.17.5": "../research-2026-12-07-0175/README.md",
    "0.18.2": "../research-2026-12-12-0182/README.md",
}
STATIC_EQUAL_TO = {
    "0.16.1": ["0.16.3"],
    "0.16.2": ["0.16.3"],
    "0.16.8": ["0.16.7"],
    "0.17.0": ["0.17.1"],
    "0.17.3": ["0.17.2", "0.17.4"],
    "0.17.5": ["0.17.4"],
    "0.18.2": ["0.18.1", "0.18.3"],
}
SERIES = "F-01 verdicts matched the baseline run for all 18 cases of the shared series"
LATER = {
    "0.14.4": ("full_cli", "2026-10-15", "two completed full-CLI samples"),
    "0.14.5": ("full_cli", "2026-10-15", "two completed full-CLI samples"),
    "0.15.0": ("full_cli", "2026-10-15", "two completed full-CLI samples"),
    "0.15.1": ("full_cli", "2026-10-15", "full CLI and executed helpers"),
    "0.15.2": ("full_cli", "2026-11-03", "full CLI and exact helpers"),
    "0.16.0": ("full_cli", "2026-11-03", "full CLI and exact helpers"),
    "0.16.3": ("full_cli", "2026-11-07", "request path present"),
    "0.16.4": ("full_cli", "2026-11-07", "request path present"),
    "0.16.5": ("full_cli", "2026-11-07", "request path observed before assertion stops; no completed run"),
    "0.16.6": ("full_cli", "2026-11-14", "full CLI against loopback fixtures"),
    "0.16.7": ("full_cli", "2026-11-19", "full CLI and loopback HTTP"),
    "0.17.1": ("full_cli", "2026-11-27", "observation retained in the full-CLI replay"),
    "0.17.2": ("default_scenario_run", "2026-11-29", SERIES),
    "0.17.4": ("default_scenario_run", "2026-12-04", SERIES),
    "0.18.0": ("default_scenario_run", "2026-12-07", SERIES),
    "0.18.1": ("default_scenario_run", "2026-12-09", SERIES),
    "0.18.3": ("default_scenario_run", "2026-12-12", SERIES),
    "0.18.4": ("default_scenario_run", "2026-12-17", SERIES),
    "0.19.0": ("default_scenario_run", "2026-12-17", SERIES),
}


def chain_equal(a, b):
    """True when every path function is byte-identical along every step between two releases of one chain."""
    for chain in analysis["chains"]:
        if a in chain and b in chain:
            i, j = sorted((chain.index(a), chain.index(b)))
            return all(analysis["pairs"][f"{x}->{y}"]["path_funcs_equal_count"] == PATH_COUNT
                       for x, y in zip(chain[i:j], chain[i + 1:j + 1]))
    raise SystemExit(f"no chain holds {a} and {b}")


rows = []
for version in in_range:
    earlier = ""
    if key(version) <= (0, 14, 3):
        note = "selected helpers executed against a local fixture"
        if version == "0.14.3":
            note += "; full CLI"
        cls, src = "helper_execution", "2026-10-09"
    elif version in STATIC_EQUAL_TO:
        partners = STATIC_EQUAL_TO[version]
        assert all(chain_equal(version, partner) for partner in partners), version
        cls, src = "static_comparison", "2026-12-22"
        note = f"{PATH_COUNT} functions on the path byte-identical to " + " and ".join(partners)
        earlier = EARLIER_STATIC.get(version, "")
    else:
        cls, src, note = LATER[version]
    rows.append({"version": version, "npm_published_utc": times[version], "evidence_class": cls,
                 "source_date": src, "source_page": SOURCES[src], "earlier_static_page": earlier, "note": note})

assert len(rows) == 84, len(rows)
counts = {}
for row in rows:
    counts[row["evidence_class"]] = counts.get(row["evidence_class"], 0) + 1
assert counts == {"helper_execution": 58, "full_cli": 12, "default_scenario_run": 7, "static_comparison": 7}, counts

data = entry / "data"
data.mkdir(parents=True, exist_ok=True)
for stale in data.glob("static-*.json"):
    stale.unlink()
buffer = io.StringIO(newline="")
writer = csv.DictWriter(buffer, fieldnames=list(rows[0]), lineterminator="\n")
writer.writeheader()
writer.writerows(rows)
(data / "versions.csv").write_bytes(buffer.getvalue().encode("utf-8"))

first_party = lambda name: name == "package.json" or name.startswith("src/lib/")
projection = {
    "schema_version": 1,
    "source": "projection of the analysis.json written by procedures/fetch_and_compare.py, built by procedures/build_entry.py",
    "compared_utc": analysis["started_utc"],
    "registry": analysis["registry"],
    "registry_dist_tags": analysis["registry_dist_tags"],
    "method": "registry tarballs verified against registry integrity, main bundle read as text, nothing executed",
    "chains": analysis["chains"],
    "stable_release_times": times,
    "versions": {
        version: {
            "npm_published_utc": r["npm_published_utc"],
            "git_head": r["git_head"],
            "tarball_bytes": r["tarball_bytes"],
            "tarball_sha256": r["tarball_sha256"],
            "tarball_sha512_sri": r["tarball_sha512_sri"],
            "npm_integrity_verified": r["npm_integrity_verified"],
            "main_chunk": r["main_chunk"],
            "main_chunk_sha256": r["main_chunk_sha256"],
            "main_chunk_lines": r["main_chunk_lines"],
            "bundled_sdk": r["sdk_paths"],
            "bundle_sections": r["sections_total"],
            "path_functions": r["path_funcs"],
            "path_function_sections": r["path_func_sections"],
        }
        for version, r in analysis["versions"].items()
    },
    "pairs": {
        pair: {
            "path_functions_compared": len(r["path_funcs_equal"]),
            "path_functions_equal": r["path_funcs_equal_count"],
            "path_functions_equal_generated_names_normalized": r["path_funcs_equal_generated_names_normalized_count"],
            "path_functions_not_equal": sorted(n for n, ok in r["path_funcs_equal"].items() if not ok),
            "path_functions_same_lines": r["path_funcs_same_lines"],
            "bundle_sections_changed_first_party": sorted(s for s in r["sections_changed"] if first_party(s)),
            "bundle_sections_changed_other": sorted(s for s in r["sections_changed"] if not first_party(s)),
            "bundle_sections_added_first_party": sorted(s for s in r["sections_only_in_b"] if first_party(s)),
            "bundle_sections_added_other_count": sum(1 for s in r["sections_only_in_b"] if not first_party(s)),
            "bundle_sections_removed_count": len(r["sections_only_in_a"]),
            "bundled_sdk_equal": r["sdk_paths_equal"],
        }
        for pair, r in analysis["pairs"].items()
    },
}
(data / "static-chains.json").write_bytes((json.dumps(projection, indent=2, ensure_ascii=False) + "\n").encode("utf-8"))

upstream = {"schema_version": 1, "source": "GitHub REST API, repository punkpeye/mcp-remote",
            "requests": ["repos/punkpeye/mcp-remote/git/ref/tags/v<version>",
                         "repos/punkpeye/mcp-remote/releases/tags/v<version>"],
            "read_utc": upstream_dir.joinpath("read-at.txt").read_text(encoding="utf-8").strip(), "releases": {}}
for version in ("0.16.8", "0.17.0"):
    tag = json.loads(upstream_dir.joinpath(f"tag-{version}.json").read_text(encoding="utf-8"))
    release = json.loads(upstream_dir.joinpath(f"release-{version}.json").read_text(encoding="utf-8"))
    upstream["releases"][version] = {
        "tag": tag["ref"], "tag_object_type": tag["object"]["type"], "tag_commit": tag["object"]["sha"],
        "registry_git_head": analysis["versions"][version]["git_head"],
        "tag_commit_equals_registry_git_head": tag["object"]["sha"] == analysis["versions"][version]["git_head"],
        "release_url": release["html_url"], "release_published_utc": release["published_at"],
        "release_note": release["body"],
        "release_note_names_a_cve_record": bool(re.search(r"CVE-2026-5199[4-7]|CVE-2026-52001", release["body"])),
    }
(data / "upstream-0168-0170.json").write_bytes((json.dumps(upstream, indent=2, ensure_ascii=False) + "\n").encode("utf-8"))

procedures = entry / "procedures"
procedures.mkdir(parents=True, exist_ok=True)
shutil.copyfile(here / "fetch_and_compare.py", procedures / "fetch_and_compare.py")
shutil.copyfile(here / "build_entry.py", procedures / "build_entry.py")

static_versions = sorted(STATIC_EQUAL_TO, key=key)
summary = {
    "schema_version": 1,
    "research_date": "2026-12-22",
    "author": "Alex Gercog",
    "assessment_type": "per_release_evidence_table",
    "record": {"finding": "F-01", "cve": "CVE-2026-51994"},
    "stable_releases": {"first": in_range[0], "last": in_range[-1], "count": len(rows)},
    "registry_latest_on_research_date": analysis["registry_dist_tags"]["latest"],
    "evidence_classes": counts,
    "runtime_observed_releases": counts["helper_execution"] + counts["full_cli"] + counts["default_scenario_run"],
    "full_cli_without_completed_run": ["0.16.5"],
    "static_only_releases": static_versions,
    "static_comparison": {
        "tarballs_compared": len(analysis["versions"]),
        "path_functions_compared": PATH_COUNT,
        "byte_identical_to_a_release_that_ran": STATIC_EQUAL_TO,
        "rebuilt_step": {
            "pair": "0.16.0->0.16.1",
            "path_functions_equal": analysis["pairs"]["0.16.0->0.16.1"]["path_funcs_equal_count"],
            "path_functions_equal_generated_names_normalized":
                analysis["pairs"]["0.16.0->0.16.1"]["path_funcs_equal_generated_names_normalized_count"],
        },
        "runtime_run": False,
    },
    "first_covered_in_this_entry": ["0.16.8", "0.17.0"],
    "evidence_supported_interval": ">=0.1.32, <=0.19.0",
    "official_ranges_changed": False,
}
(entry / "SUMMARY.json").write_bytes((json.dumps(summary, indent=2, ensure_ascii=False) + "\n").encode("utf-8"))

files = []
for path in sorted(p for p in entry.rglob("*") if p.is_file() and p.name != "MANIFEST.json"):
    raw = path.read_bytes()
    files.append({"path": path.relative_to(entry).as_posix(), "bytes": len(raw), "sha256": hashlib.sha256(raw).hexdigest()})
manifest = {
    "schema_version": 1,
    "research_date": "2026-12-22",
    "source_artifacts": {
        "repo_base": repo_base,
        "package_archive_sha256": {v: r["tarball_sha256"] for v, r in analysis["versions"].items()},
    },
    "files": files,
}
(entry / "MANIFEST.json").write_bytes((json.dumps(manifest, indent=2, ensure_ascii=False) + "\n").encode("utf-8"))
print("rows", len(rows), counts)
print("upstream", {v: (r["tag_commit"][:8], r["tag_commit_equals_registry_git_head"], r["release_note_names_a_cve_record"])
                   for v, r in upstream["releases"].items()})
print("files", [(f["path"], f["bytes"]) for f in files])
