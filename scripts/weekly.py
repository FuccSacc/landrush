"""Build the weekly public feed from the trade guides."""
import json
from datetime import datetime, timedelta, timezone
from email.utils import format_datetime
from pathlib import Path
from xml.etree import ElementTree as ET

ROOT = Path(__file__).resolve().parent.parent
BASE = "https://fuccsacc.github.io/landrush/"
START = datetime(2026, 12, 4, 17, tzinfo=timezone.utc)


def generate(now):
    guides = json.loads((ROOT / "data/naming-guidance.json").read_text())
    rss = ET.Element("rss", version="2.0")
    channel = ET.SubElement(rss, "channel")
    ET.SubElement(channel, "title").text = "Landrush weekly naming guide"
    ET.SubElement(channel, "link").text = BASE + "names/"
    ET.SubElement(channel, "description").text = "A practical domain naming exercise for a different trade each week."
    for index, (slug, paragraphs) in reversed(list(enumerate(guides.items()))):
        date = START + timedelta(weeks=index)
        if date > now:
            continue
        url = BASE + "names/" + slug + "/"
        item = ET.SubElement(channel, "item")
        ET.SubElement(item, "title").text = "Choosing a domain for " + slug.replace("-", " ")
        ET.SubElement(item, "link").text = url + "?utm_source=rss&utm_medium=feed&utm_campaign=weekly_naming"
        ET.SubElement(item, "guid", isPermaLink="true").text = url
        ET.SubElement(item, "description").text = paragraphs[0]
        ET.SubElement(item, "pubDate").text = format_datetime(date, usegmt=True)
    ET.indent(rss)
    return ET.tostring(rss, encoding="utf-8", xml_declaration=True) + b"\n"


if __name__ == "__main__":
    (ROOT / "weekly.xml").write_bytes(generate(datetime.now(timezone.utc)))
