export default async (request) => {
  const url = new URL(request.url);
  const name = url.searchParams.get("name");

  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Content-Type": "application/json",
  };

  if (!name) {
    return new Response(JSON.stringify({ error: "Missing ?name= parameter" }), { status: 400, headers });
  }

  try {
    const searchRes = await fetch(
      `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(name + " golfer")}&srlimit=8&format=json`
    );
    const searchData = await searchRes.json();
    const hits = searchData?.query?.search ?? [];

    if (!hits.length) {
      return new Response(JSON.stringify({ error: `No Wikipedia page found for "${name}"` }), { status: 404, headers });
    }

    const nameLower = name.toLowerCase();
    let pageTitle = hits[0].title;
    for (const h of hits) {
      const t = h.title.toLowerCase();
      if (t === nameLower || t === `${nameLower} (golfer)`) { pageTitle = h.title; break; }
      if (t.includes(nameLower) && !t.includes("disambiguation")) { pageTitle = h.title; break; }
    }

    const parseRes = await fetch(
      `https://en.wikipedia.org/w/api.php?action=parse&page=${encodeURIComponent(pageTitle)}&prop=text&format=json`
    );
    const parseData = await parseRes.json();

    if (parseData.error) {
      return new Response(JSON.stringify({ error: parseData.error.info ?? "Wikipedia error" }), { status: 404, headers });
    }

    return new Response(JSON.stringify({
      title: parseData.parse.title,
      html: parseData.parse.text["*"],
      wikiUrl: `https://en.wikipedia.org/wiki/${encodeURIComponent(pageTitle.replace(/ /g, "_"))}`,
    }), { status: 200, headers });

  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500, headers });
  }
};
