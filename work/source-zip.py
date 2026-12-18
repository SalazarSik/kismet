"""Package only explicit repository entries. No dependency or deployment directories."""
from hashlib import sha256
from json import loads
from pathlib import Path
from tempfile import NamedTemporaryFile
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED


root = Path(__file__).resolve().parent.parent
version = loads((root / "package.json").read_bytes())["version"]
archive = root / "outputs" / ("Kismet-" + ".".join(version.split(".")[:2]) + "-Kaynak.zip")
archive.parent.mkdir(exist_ok=True)

# .gitignore doubles as a list of concrete source paths. Wildcards fail closed.
entries = {}
for line in (root / ".gitignore").read_text(encoding="utf-8").splitlines():
    if not line.startswith("!/") or line.endswith("/"):
        continue
    name = line[2:]
    source = root / name
    if (name in entries or set(name) & set("*?[]:\\") or not source.is_file()
            or source.resolve().relative_to(root).as_posix() != name):
        raise ValueError("Geçersiz kaynak yolu " + name)
    entries[name] = sha256(source.read_bytes()).digest()
if not {"README.md", ".gitignore", ".gitattributes", "package.json", "work/v2/build.cjs"} <= entries.keys():
    raise ValueError("Eksik kaynak listesi")

with NamedTemporaryFile(dir=archive.parent, delete=False) as temporary:
    staging = Path(temporary.name)
try:
    with ZipFile(staging, "w") as bundle:
        for name in sorted(entries):
            # A constant timestamp and permissions keep repeat exports reproducible.
            item = ZipInfo(name)
            item.create_system = 3
            item.external_attr = 0o100644 << 16
            bundle.writestr(item, (root / name).read_bytes(), compress_type=ZIP_DEFLATED)
    with ZipFile(staging) as bundle:
        if sorted(bundle.namelist()) != sorted(entries):
            raise ValueError("Dosya listesi eşleşmedi")
        for name, expected in entries.items():
            if sha256(bundle.read(name)).digest() != expected:
                raise ValueError("Dosya denetlenemedi " + name)
    staging.replace(archive)
finally:
    staging.unlink(missing_ok=True)

print(archive.name, len(entries), "dosya", sha256(archive.read_bytes()).hexdigest())
