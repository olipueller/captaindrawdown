---
title: "Data changelog"
description: "What changed in each release of Captain Drawdown's CDR Databases, newest first; an older entry unfolds."
url: "/data/changelog/"
hideMeta: true
---

<details class="cd-more cd-rel" id="v2026-12-4" open><summary><b>2026-12.4</b><span class="when">2026-12-07</span><span class="ds">All tables</span></summary>

- Release 2026-12.4: 875 published companies (1,734 monitored in the database), 29,032 researchers, 14 shops; 8 pathway top lists.
- Mineralization: research on injecting CO2 into basalt, peridotite and other reactive rock (Carbfix, Wallula) now counts as carbon removal research whatever the source of the CO2. That rock is where direct air capture in Iceland stores its CO2. Before, such work counted only when it named removal itself. A researcher's note pointed me to the gap. Counted mineralization works since 2010: 1,335, up from 642.
- I widened the search for mineralization: storage in basalt and peridotite, the British spelling mineralisation, and Carbfix by name. 1,592 works entered the census and were read under the same rule.
- A business-school teaching note on Carbfix left the papers table. It is not research.
- Companies: the finds of the December search are checked. Six join the directory, 17 wait under observation, eight were rejected and five were already listed under another name.
- No new Zenodo version with this release: Zenodo gets one version a month, the next with the update of 15 January 2027. The archived citation stays with release 2026-12.3.

</details>
<details class="cd-more cd-rel"><summary><b>2026-12.4</b><span class="when">2026-12-07</span><span class="ds">Companies</span></summary>

- 875 published companies (+6 against 2026-12.3).
- 6 newly published: Asia Renew Science, Buildify.earth, CarbonFix, Deutscher Verband für negative Emissionen, Nordic Carbon Removal Association and 1 more.

</details>
<details class="cd-more cd-rel"><summary><b>2026-12.4</b><span class="when">2026-12-07</span><span class="ds">Researchers</span></summary>

- 29,032 researchers listed (+1,629 against 2026-12.3); 7,703 papers (+456).
- New list leaders: Mineralization most active: Ian Power → Herbert T. Schaef; Mineralization most cited: Ian Power → Éric H. Oelkers.

</details>
<details class="cd-more cd-rel"><summary><b>2026-12.4</b><span class="when">2026-12-07</span><span class="ds">Shops</span></summary>

- 14 shops (+0 against 2026-12.3). No listing, price or rating changes.

</details>
<details class="cd-more cd-rel" id="v2026-12-3"><summary><b>2026-12.3</b><span class="when">2026-12-03</span><span class="ds">All tables</span></summary>

- Release 2026-12.3: 869 published companies (1,747 monitored in the database), 27,403 researchers, 14 shops; 8 pathway top lists.
- Company descriptions, scope notes and closing notes use one spelling for the site's own words (mineralization, carbonization, fertilization), as the method list does; 32 texts changed, names and quoted titles did not.
- Top lists: the most-cited lists now need at least two counted works, as the most-active lists do since 2026-12.1. One paper is no ranking of a person: on Biomass burial 87 of the 100 most cited had a single work. Both lists of a pathway now hold the same circle of researchers, the list of a small pathway is shorter (Biomass burial worldwide: 100 before, about a quarter of that now), and a researcher who was listed for one work alone has no profile page any more. Manifest field `min_cited_works`.
- Researchers are counted since 2010, the year the works are counted from; until release 2026-12.2 the count started in 2021. A researcher is everyone with at least one counted work since 2010. The number is therefore larger and not comparable with the one before: counted differently, not grown. Headline, countries, pathways and sectors use this one count (manifest fields `count_from`, `active`, `active_from`); the top lists still rank by the works since 2021, and each list says how many of the pathway's researchers have such a work (`authors_with_papers` beside the new `researchers`). For researchers whose counted works all lie before 2021, country, sector and institution are those of the OpenAlex author record.
- Monthly run of December, done on 3 December instead of the 15th: papers and researchers to 3 December (51 works newly counted, 2 no longer), every listed company's website, job board and registry entries looked at again, staff figures refreshed for 596 companies. The next release follows on 15 January 2027.
- New state for companies, "not listed at the moment": a company whose removal is announced only, whose carbon is not stored for good, or that trades avoidance and nature-based credits stays in the database and is looked at every month, but it is not in the directory and not in the files. 88 companies are in this state; 50 of them were listed in release 2026-12.2. Their old address says that the company is not listed at the moment. A registry entry, an issuance or a dated report of a running plant brings a company back for a check.
- 16 companies are new in the directory, each confirmed on its own website, which is recorded as the source. What the monthly search finds is a candidate from now on and is listed only after that check; 45 candidates of this month's search wait for it.
- Company status: the look at a company's own website no longer counts the hosting provider's error page as a living site, nor the day of the look as a date on the page. Five companies stood as Active in release 2026-12.2 on that ground alone; they carry the status their dated evidence gives.
- CERES is listed as CERES-CERT (Switzerland), the body that verifies biochar carbon sinks; the old address forwards. Landforce carries the address of its own site.
- Size class: a staff count that lies two size classes above the range a company states itself does not replace that range. No size class changed in this release.

</details>
<details class="cd-more cd-rel"><summary><b>2026-12.3</b><span class="when">2026-12-03</span><span class="ds">Companies</span></summary>

- 869 published companies (-34 against 2026-12.2).
- 1 entries have a new address; the old addresses redirect.
- 16 newly published: Agrotech Bioenergy, Aqualibre Africa, Artio, CO2 Lock, Carbon350 and 11 more.
- 50 no longer published: ACT Group, ADNOC, Aerial, Alto, Arianne Phosphate and 45 more.
- Liveliness status changed for 16 companies (6 up: Aemetis, Gevo, Orbital Materials and 3 more; 10 down: Atmoz Restore, Beetle Regen Solutions, Carbon Time and 7 more).
- Country corrected for 1 company: CERES-CERT.
- Size class corrected for 74 companies: 2dot0, ANDRITZ, APD and 71 more.

</details>
<details class="cd-more cd-rel"><summary><b>2026-12.3</b><span class="when">2026-12-03</span><span class="ds">Researchers</span></summary>

- 27,403 researchers listed (+4,537 against 2026-12.2); 7,247 papers (+49).

</details>
<details class="cd-more cd-rel"><summary><b>2026-12.3</b><span class="when">2026-12-03</span><span class="ds">Shops</span></summary>

- 14 shops (+0 against 2026-12.2). No listing, price or rating changes.

</details>
<details class="cd-more cd-rel" id="v2026-12-2"><summary><b>2026-12.2</b><span class="when">2026-11-28</span><span class="ds">All tables</span></summary>

- Release 2026-12.2: 903 published companies (1,643 monitored in the database), 22,866 researchers, 14 shops; 8 pathway top lists.
- A corrections release: the data day stays 28 November 2026. A second review of every company entry and every listed work found errors of the first; this release carries the corrections. Counts are smaller where entries were merged, closed or taken out, not because the field shrank.
- New file `papers` (CSV and JSON): every counted work on carbon removal since 2010 once, 9,634 works, with title, year, kind, venue, authors by name as the bibliographic record gives them, pathways, citations, kind of study and of evidence, and a link. No abstracts.
- Authors of a work stand in the order of its record. For 2,875 older works the names had been stored without their order and a list sorted by name had been shown as first and last author. 9,005 of 9,634 works now name a journal, a preprint server or a repository (4,406 of 9,840 before).
- What counts as a work, drawn tighter: essays by school pupils, magazine pieces, blog posts, editors' notes on another paper, registrations of a study, submissions to consultations, extended abstracts of meetings and withdrawn records do not count (147 works); 98 further records of a listed work are joined to it; 63 works no longer count after one more reading. Commentaries and perspectives in journals count when carbon removal is their subject (98 works). Eight well-known works that were missing are added. Papers since 2021: 7,379 to 7,198.
- The kind of a work follows where its record sits: a record with the DOI of a preprint server is a preprint, a deposit on a repository a report, a thesis a thesis. Titles with a split formula ("CO 2") are joined.
- Top lists: a record that gives a person's first names as initials is merged into the record with the names when institution and two works agree (8 pairs); one spelling per institution. 1,274 researchers are listed (1,283 before): 13 new, 22 no longer on a list.
- Company status, second pass of the rule: a news item counts only when it names the company or comes from the company's own website or LinkedIn page, and only with its own day. A post that was stored again, a headline that merely contains a word that is also a company name, and a profile in a business database no longer make a company Active. Active 602 to 447, No recent evidence 294 to 431, Suspect 16 to 8, Likely dead 9 to 17.
- 903 companies are published (921 before): 644 suppliers and 259 enabling companies. Thirteen more companies whose end a source documents are on the list of closed companies (34 in all); two companies carry their new names; two entries that had been merged by mistake stand on their own again; entries that by their own text are no removal company, or no company, left the published directory.
- 449 company entries were read again with the company's website: descriptions state the fact without naming how it was found, notes say which part of a business counts as removal, and role, method or pathway were corrected for 107 entries.
- Column `cdr_focus` now has three values: core (carbon removal is the core business; before: supplier or ecosystem), division, side_business. What a company does is in `role`.
- Column `registries` names the registries the company page names: those with projects under the company's name and plain memberships (124 companies, 64 before). On the pages a registry date is the first issuance of a project; the figures of OffsetsDB are its snapshot of 1 June 2026.
- No size class for a division or side business whose figure read micro or small: that figure belonged to a sub-page, not to the company.
- Charts drawn from the company table name its licence, CC BY-NC-SA 4.0. The manifest and the API index name a licence and a citation for each of the four tables.

</details>
<details class="cd-more cd-rel"><summary><b>2026-12.2</b><span class="when">2026-11-28</span><span class="ds">Companies</span></summary>

- 903 published companies (-18 against 2026-12.1).
- 2 entries have a new address; the old addresses redirect.
- 2 newly published: Arbon Earth, Vault 44.01.
- 20 no longer published: ACR Carbon, Atalanta Climate, BioUrja, Blue Skies Minerals, CO2 Energie and 15 more.
- Liveliness status changed for 151 companies (151 down: 8 Rivers, ADNOC, APChemi and 148 more).
- Primary pathway corrected for 10 companies: ADNOC, Altitude, Carbfix and 7 more.
- Country corrected for 5 companies: Biochar Energy Sustainable Technologies, Capital Link Green, Carbonfuture and 2 more.
- Size class corrected for 1 company: Revora Materials.

</details>
<details class="cd-more cd-rel"><summary><b>2026-12.2</b><span class="when">2026-11-28</span><span class="ds">Researchers</span></summary>

- 22,866 researchers listed (-326 against 2026-12.1); 7,198 papers (-181).

</details>
<details class="cd-more cd-rel"><summary><b>2026-12.2</b><span class="when">2026-11-28</span><span class="ds">Shops</span></summary>

- 14 shops (+0 against 2026-12.1). No listing, price or rating changes.

</details>
<details class="cd-more cd-rel" id="v2026-12-1"><summary><b>2026-12.1</b><span class="when">2026-11-28</span><span class="ds">All tables</span></summary>

- Release 2026-12.1: 921 published companies (1,646 active), 23,192 researchers, 14 shops; 8 pathway top lists.
- Why the numbers are smaller: this release follows a review of every company, every listed researcher and every listed paper. The field did not shrink; I count more strictly. Published companies go from 1,062 to 921, listed researchers from 25,050 to 23,192, papers since 2021 from 8,755 to 7,379. The notes below say what changed, table by table.
- Companies, who is listed: the directory holds companies that remove carbon and keep it stored, and the companies that equip or serve them. 18 entries that were one company twice are merged. 124 entries left the published directory: companies that only trade, measure or certify nature-based or avoidance credits, companies whose carbon is burned or released again, companies that handle fossil CO2 only, public bodies and university units (not companies), entries I could not confirm on a website of their own or on a registry, and companies whose end is documented. The last group, 21 companies, has its own list at /directory/closed/ and its own file, companies_closed. Companies of which only a part counts as removal say on their page which part.
- Companies, role, pathway and method: every company has a role, supplier (it removes carbon and sells, or plans to sell, the certificates) or enabling (equipment and inputs, or services), one pathway and one method from a fixed list per pathway. "Enabling Tech" is no pathway any more: an enabling company stands with the pathway it works for, and those that serve several pathways stand under "CDR in general". One boundary is drawn in one place: alkalinity added to rivers, wastewater plants and pit lakes is Enhanced Weathering, alkalinity put directly into the sea is Ocean CDR. Entries that belong to one group (parent, subsidiary, plant) name each other.
- Companies, status: the status rests on dated evidence about the company, no longer on how recently I looked. Active needs a dated sign of activity from the last 12 months (a registry, news, a dated post on the company's website, an open role seen in the last 90 days). Without one the company stands under "No recent evidence" (the former "Moderate"), which says nothing against it. Suspect and Likely dead need a website that no longer answers or is parked. On 28 November that gives 602 Active, 294 No recent evidence, 16 Suspect and 9 Likely dead; the release before had 131 Likely dead, most of them wrongly.
- Companies, names and texts: names follow one rule (no legal form unless the rest is too generic, no addition in brackets, one entry is one company) and every address is ASCII; 99 published entries have a new address, the old ones redirect. 307 descriptions were written again because they read like a research log, used internal vocabulary, stated a headcount or told a plan whose year has passed; a description with one of these defects is no longer released.
- Company file, columns: new are method, role, role_type, related_slugs and former_slugs (the addresses an entry had before, to join with older releases). liveliness_tier has the new values, last_evidence_date is the dated evidence the status rests on (a day, or a month where the evidence gives no day). Dropped are category (the label of the list the directory started from), liveliness_score, puro_issued_tco2 (empty in every row) and description_source (one value in every row). registries names carbon registries only. size_class is the size of the whole company and is empty when no page of the company itself stands behind it. date_added is the day the entry came into the directory.
- Papers, what counts: each work counts once, with the year, the authors and the citations of its published version; a preprint, its journal version and a repository copy are one work (1,636 records are marked as further versions). Preprints (SSRN included), theses, technical reports of research laboratories and uploads on ResearchGate count as works. Abstracts of meeting contributions, slides, posters, patents, calls for proposals, crowdfunding pages, brochures, project deliverables of EU projects and repository entries without a text do not; 352 records that counted in release 2026-12 are left out this way. The chapters of one book count as one work of their author.
- Papers, the reading rule: three points are sharper. A work that captures CO2 only to turn it into fuel or another short-lived product does not count; a work that does not say what happens to the captured carbon still counts. Storage has to last for decades or longer: macroalgae that are grown and sunk into the deep sea count as Ocean CDR, kelp forests, seagrass, mangroves and salt marshes do not. Minerals put into the sea are Ocean CDR only; alkalinity added to rivers and wastewater is Enhanced Weathering. 2,984 works were read again under this rule, and 199 more after a review of all listed works.
- Researchers: when OpenAlex lists one author of a paper under two records with the same name, the paper is credited once: 77 such pairs were one person and are merged, in 272 cases the second record was a namesake and loses the paper. Several researchers from other fields who stood on a top list through a namesake's papers are no longer listed. Hospitals and medical schools are no longer taken as the institution of a carbon removal researcher. Researchers per pathway (authors_with_papers) are counted like every other number: unique works, the authors of the published version.
- Top lists, new rules: researchers with the same score share a rank; the most-active lists hold researchers with at least two counted works; a list ends where the tie at its cut-off begins, so it can be shorter than 100 (Biomass Burial: 25). 160 researchers are new on a list and 216 left; who is on no list has no profile page. The file names top100_* and top50_europe_* stay; the manifest gives the length of each list (n_global, n_europe, n_cited_global, n_cited_europe). New column rank_scope (world or europe) says which list the ranks of a row belong to; rank_by_activity is empty for a researcher with fewer than two works. In the paper files, links lead to the DOI where there is one, titles carry no markup, and counted_with marks chapters that count together.
- One pathway got a clearer name: "Cross-cutting CDR" is "CDR in general" in every file and on every page. The addresses and file names keep the first name (/data/researchers/cross-cutting-cdr/, top100_cross-cutting-cdr.csv); the new name leads to the same pages.
- Shops: the page /data/shops/ shows the 14 shops themselves, with price, certifier, delivery time and rating. The file has new columns: slug and profile_url (the shop's entry in the company directory, whose name the shop now carries), pathway, price_amount, price_max, price_currency and price_text (in place of the one price string), note, and delivery_time in one wording. Four shops have no certifier in my survey; the column is empty there.
- The data page presents everything as one dataset, Captain Drawdown's CDR Databases, in four tables: companies, researchers, papers and shops, with one release and one changelog. The licences are unchanged: CC BY 4.0 for everything except the company table, which is CC BY-NC-SA 4.0 because the list the directory started from carries that licence. The manifest names the dataset, the four tables and the licence line, and each file carries its table. The API has a new endpoint for the closed companies (companies-closed.json).

</details>
<details class="cd-more cd-rel"><summary><b>2026-12.1</b><span class="when">2026-11-28</span><span class="ds">Companies</span></summary>

- 921 published companies (-141 against 2026-12).
- 99 entries have a new address, and 18 entries were merged into another entry of the same company; the old addresses redirect.
- 1 newly published: Suriname Bamboo Company.
- 124 no longer published: ATOA Carbon, Aichi Obiettivo 20 srl, Amata Green Consulting, SL (Amata Green), Aspiring Materials, Beaver Lake Renewable Energy and 119 more.
- The status follows a new rule from this release on, so it cannot be compared company by company with the release before: 602 Active, 294 No recent evidence, 16 Suspect, 9 Likely dead.
- Primary pathway corrected for 23 companies: ADNOC, Alkamy Carbon, Australian Carbon Vault and 20 more.
- Country corrected for 2 companies: Pure Carbon Partners, Regenovation.
- Size class corrected for 1 company: Relae.

</details>
<details class="cd-more cd-rel"><summary><b>2026-12.1</b><span class="when">2026-11-28</span><span class="ds">Researchers</span></summary>

- 23,192 researchers listed (-1,858 against 2026-12); 7,379 papers (-1,376).
- Top lists: removed Cross-cutting CDR; added CDR in general.
- New list leaders: Ocean CDR most active: Ulf Riebesell → Lennart T. Bach.

</details>
<details class="cd-more cd-rel"><summary><b>2026-12.1</b><span class="when">2026-11-28</span><span class="ds">Shops</span></summary>

- 14 shops (+0 against 2026-12). No listing, price or rating changes.

</details>
<details class="cd-more cd-rel" id="v2026-12"><summary><b>2026-12</b><span class="when">2026-11-28</span><span class="ds">All tables</span></summary>

- Release 2026-12: 1,062 published companies (1,685 active), 25,050 researchers, 14 shops; 8 pathway top lists.
- Edition 2026-12 sums up everything since release 2026-11 of 15 November; the interim releases 2026-11.5 and 2026-11.6 are part of it. The dataset entries below compare with 2026-11.
- Calibrated estimate removed. Until this release the census showed a second figure next to the listed count, scaled per country with factors from a March 2026 sample. Those factors were measured on the keyword-sorted census and mostly subtracted wrong entries; reading every paper now removes those entries directly, so the factors no longer apply. The column calibrated_estimate is gone from researchers_by_country, from the manifest headline and from the API. The listed count is a lower bound.
- Researcher census: new paper classification. Every paper is now read, title and abstract, by a language model and counts only when carbon removal is its subject; a second, stronger reading confirms every paper that counts (method: /cdr-researcher-census/method/). Until 2026-11.5 keyword patterns sorted the papers, and they also caught papers that share a method's vocabulary without being about removal: biochar as adsorbent or fertiliser, natural rock weathering, soil science. The census is therefore smaller and stricter: 25,050 researchers and 8,755 papers, against 57,175 and 16,488 in 2026-11.
- Two new pathways with their own top lists: Mineralization and Biomass Burial, eight pathways in all. Meeting abstracts no longer count as papers; organisations that appear as authors are no longer listed; a paper on carbon removal across methods that also covers soil carbon now counts as cross-cutting.
- New pages: research by pathway since 2010 (/pathways/compare/) with works and researchers per year, kind of work, evidence, variants and funders, one page per pathway. The search was widened by 22 phrases after an audit of what it missed, and T. J. Suhrhoff's bibliography of enhanced weathering literature is matched by DOI and title every month.
- Company directory: 151 more published companies than in 2026-11. The monthly company search ran on 16 November over nine sources; the last search before it was the directory build in April 2026. Every new entry was classified with a web check before it was published. 52 companies marked unreachable in April were rechecked and are listed again; 10 stay inactive. Timber Carbon (timbercarbon.ch) replaces the wrongly listed Timber Finance. Most companies added since 2026-11 have no size class yet; it follows in December.

</details>
<details class="cd-more cd-rel"><summary><b>2026-12</b><span class="when">2026-11-28</span><span class="ds">Companies</span></summary>

- 1,062 published companies (+151 against 2026-11).
- 152 newly published: 2dot0, ANDRITZ, Advanced Resilient Biocarbon, Aeon Blue, Aerial and 147 more.
- 1 no longer published: Timber Finance.
- Liveliness status changed for 3 companies (1 up: Waterberg Carbon Co; 2 down: ADNOC, Ocean Nourishment Corporation).
- Size class corrected for 1 companies: Climate Impact X.

</details>
<details class="cd-more cd-rel"><summary><b>2026-12</b><span class="when">2026-11-28</span><span class="ds">Researchers</span></summary>

- 25,050 researchers listed (-32,125 against 2026-11); 8,755 papers (-7,733).
- Top lists: added Biomass Burial, Mineralization.
- New list leaders: DAC most active: USDOE Office of Fossil Energy (FE) → Christopher W. Jones; DAC most cited: Noah McQueen → Christopher W. Jones; BECCS most active: Daniela Thrän → William Joe Sagues; BECCS most cited: Ahmed I. Osman → Marco Mazzotti; Biochar most active: Daniel C.W. Tsang → Nikolas Hagemann; Biochar most cited: Daniel C.W. Tsang → Johannes Lehmann.

</details>
<details class="cd-more cd-rel"><summary><b>2026-12</b><span class="when">2026-11-28</span><span class="ds">Shops</span></summary>

- 14 shops (+0 against 2026-11). No listing, price or rating changes.

</details>
<details class="cd-more cd-rel" id="v2026-11-6"><summary><b>2026-11.6</b><span class="when">2026-11-28</span><span class="ds">All tables</span></summary>

- Release 2026-11.6: 1,062 published companies (1,685 active), 25,050 researchers (calibrated estimate 23,617), 14 shops; 8 pathway top lists.
- Researcher census: new paper classification. Every paper is now read, title and abstract, by a language model and counts only when carbon removal is its subject; a second, stronger reading confirms every paper that counts (method: /cdr-researcher-census/method/). Until this release keyword patterns sorted the papers, and they also caught papers that share a method's vocabulary without being about removal: biochar as adsorbent or fertiliser, natural rock weathering, soil science. The census is therefore smaller and stricter than in 2026-11.5.
- Two new pathways with their own top lists: Mineralization and Biomass Burial, eight pathways in all. Meeting abstracts no longer count as papers; organisations that appear as authors are no longer listed; a paper on carbon removal across methods that also covers soil carbon now counts as cross-cutting.
- New pages: research by pathway since 2010 (/pathways/compare/) with works and researchers per year, kind of work, evidence, variants and funders, one page per pathway. The search was widened by 22 phrases after an audit of what it missed, and T. J. Suhrhoff's bibliography of enhanced weathering literature is matched by DOI and title every month.

</details>
<details class="cd-more cd-rel"><summary><b>2026-11.6</b><span class="when">2026-11-28</span><span class="ds">Companies</span></summary>

- 1,062 published companies (+0 against 2026-11.5).
- Size class corrected for 2 companies: Climate Impact X, Eleryc.

</details>
<details class="cd-more cd-rel"><summary><b>2026-11.6</b><span class="when">2026-11-28</span><span class="ds">Researchers</span></summary>

- 25,050 researchers listed (-32,125 against 2026-11.5); calibrated estimate 23,617; 8,755 papers (-7,733).
- Top lists: added Biomass Burial, Mineralization.
- New list leaders: DAC most active: USDOE Office of Fossil Energy (FE) → Christopher W. Jones; DAC most cited: Noah McQueen → Christopher W. Jones; BECCS most active: Daniela Thrän → William Joe Sagues; BECCS most cited: Ahmed I. Osman → Marco Mazzotti; Biochar most active: Daniel C.W. Tsang → Nikolas Hagemann; Biochar most cited: Daniel C.W. Tsang → Johannes Lehmann.

</details>
<details class="cd-more cd-rel"><summary><b>2026-11.6</b><span class="when">2026-11-28</span><span class="ds">Shops</span></summary>

- 14 shops (+0 against 2026-11.5). No listing, price or rating changes.

</details>
<details class="cd-more cd-rel" id="v2026-11-5"><summary><b>2026-11.5</b><span class="when">2026-11-16</span><span class="ds">All tables</span></summary>

- Release 2026-11.5: 1,062 published companies (1,685 active), 57,175 researchers (calibrated estimate 53,199), 14 shops; 6 pathway top lists.
- Company directory update. The monthly company search ran on 16 November over nine sources; the last search before it was the directory build in April 2026, so this release holds what was found since then. Every new entry was classified with a web check before it was published.
- 52 companies marked unreachable in April were rechecked and are listed again; 10 stay inactive.
- Timber Carbon (timbercarbon.ch) replaces the wrongly listed Timber Finance. Most companies added in this release have no size class yet; it follows in December.

</details>
<details class="cd-more cd-rel"><summary><b>2026-11.5</b><span class="when">2026-11-16</span><span class="ds">Companies</span></summary>

- 1,062 published companies (+151 against 2026-11).
- 152 newly published: 2dot0, ANDRITZ, Advanced Resilient Biocarbon, Aeon Blue, Aerial and 147 more.
- 1 no longer published: Timber Finance.
- Liveliness status changed for 3 companies (1 up: Waterberg Carbon Co; 2 down: ADNOC, Ocean Nourishment Corporation).
- Size class corrected for 1 companies: Eleryc.

</details>
<details class="cd-more cd-rel"><summary><b>2026-11.5</b><span class="when">2026-11-16</span><span class="ds">Researchers</span></summary>

- 57,175 researchers listed (+0 against 2026-11); calibrated estimate 53,199; 16,488 papers (+0).

</details>
<details class="cd-more cd-rel"><summary><b>2026-11.5</b><span class="when">2026-11-16</span><span class="ds">Shops</span></summary>

- 14 shops (+0 against 2026-11). No listing, price or rating changes.

</details>
<details class="cd-more cd-rel" id="v2026-11"><summary><b>2026-11</b><span class="when">2026-11-15</span><span class="ds">All tables</span></summary>

- Release 2026-11: 911 published companies (1,470 active), 57,175 researchers (calibrated estimate 53,199), 14 shops; 6 pathway top lists.

</details>
<details class="cd-more cd-rel"><summary><b>2026-11</b><span class="when">2026-11-15</span><span class="ds">Companies</span></summary>

- First release: 911 published companies from 66 countries; largest pathways Biochar 378, Enabling Tech 179, DAC 122, BECCS 84.

</details>
<details class="cd-more cd-rel"><summary><b>2026-11</b><span class="when">2026-11-15</span><span class="ds">Researchers</span></summary>

- First release: 57,175 researchers listed (calibrated estimate 53,199) from 16,488 papers; 6 pathway top lists.

</details>
<details class="cd-more cd-rel"><summary><b>2026-11</b><span class="when">2026-11-15</span><span class="ds">Shops</span></summary>

- First release: 14 shops with a live checkout and third-party certification; prices in per tonne CO₂.

</details>
<details class="cd-more cd-rel" id="v2026-11-4"><summary><b>2026-11.4</b><span class="when">2026-11-05</span><span class="ds">All tables</span></summary>

- Release 2026-11.4, the first public release (5 November 2026): 913 published companies (1,470 monitored), 55,865 researchers (calibrated estimate 51,946), 14 shops; six pathway top lists, two lists each (most active, most cited).
- Scope: high-permanence pathways only. Soil carbon research is not published (it held 42,911 of the 95,329 researchers listed internally in October, mostly agricultural soil science); General CDR counts a paper only when it carries no other pathway tag and is labelled Cross-cutting CDR; companies whose only pathway is afforestation are not published.

</details>
<details class="cd-more cd-rel"><summary><b>2026-11.4</b><span class="when">2026-11-05</span><span class="ds">Companies</span></summary>

- First release: 913 published companies from 65 countries; largest pathways Biochar 377, Enabling Tech 179, DAC 125, BECCS 84.

</details>
<details class="cd-more cd-rel"><summary><b>2026-11.4</b><span class="when">2026-11-05</span><span class="ds">Researchers</span></summary>

- First release: 55,865 researchers listed (calibrated estimate 51,946) from 15,896 papers; 6 pathway top lists.

</details>
<details class="cd-more cd-rel"><summary><b>2026-11.4</b><span class="when">2026-11-05</span><span class="ds">Shops</span></summary>

- First release: 14 shops with a live checkout and third-party certification; prices in per tonne CO₂.

</details>
<details class="cd-more cd-rel" id="vdirectory-v3"><summary><b>Directory v3</b><span class="when">2026-11-04</span><span class="ds">Companies</span></summary>

- Public scope redrawn for the data release: published are the active suppliers, divisions, ecosystem companies and side businesses (913 of 1,470 active); buyers, entries under review, academic institutions and companies whose only pathway is afforestation stay in the database but are not published. Exact headcounts replaced by EU SME size classes, liveliness shown as tier plus a 0 to 100 score, every company page carries its evidence and history.

</details>
<details class="cd-more cd-rel" id="vdirectory-refresh"><summary><b>Directory refresh</b><span class="when">2026-10-15</span><span class="ds">Companies</span></summary>

- Monthly refresh: 169 tier changes, 130 up and 39 down (114 Moderate to Active, 16 Active to Likely Dead, 12 Active to Suspect, 11 Likely Dead to Active); size data refreshed for 20 companies; no additions or removals. [Industry update, October 2026](/posts/cdr-industry-update-2026-10/).

</details>
<details class="cd-more cd-rel" id="vcensus-refresh"><summary><b>Census refresh</b><span class="when">2026-10-11</span><span class="ds">Researchers</span></summary>

- Monthly database refresh: 1,779 new papers discovered and classified, 2,669 new researchers (92,660 → 95,329); author metrics re-enriched.

</details>
<details class="cd-more cd-rel"><summary><b>Directory refresh</b><span class="when">2026-09-15</span><span class="ds">Companies</span></summary>

- Monthly refresh: 109 tier changes (36 Moderate to Active, 28 Likely Dead to Active, 18 Suspect to Active, 10 Moderate to Suspect); no additions or removals. [Industry update, September 2026](/posts/cdr-industry-update-2026-09/).

</details>
<details class="cd-more cd-rel"><summary><b>Census refresh</b><span class="when">2026-09-11</span><span class="ds">Researchers</span></summary>

- Monthly database refresh: 1,348 new papers discovered and classified, 2,091 new researchers (90,569 → 92,660); author metrics re-enriched.

</details>
<details class="cd-more cd-rel"><summary><b>Directory refresh</b><span class="when">2026-08-15</span><span class="ds">Companies</span></summary>

- Monthly refresh: 204 tier changes, mostly upgrades (85 Moderate to Active, 52 Likely Dead to Active, 38 Suspect to Active); size data refreshed for 7 companies; no additions or removals.

</details>
<details class="cd-more cd-rel"><summary><b>Census refresh</b><span class="when">2026-08-11</span><span class="ds">Researchers</span></summary>

- Monthly database refresh: 1,758 new papers discovered and classified, 1,861 new researchers (88,708 → 90,569); author metrics re-enriched.

</details>
<details class="cd-more cd-rel"><summary><b>Directory refresh</b><span class="when">2026-07-15</span><span class="ds">Companies</span></summary>

- Monthly refresh: 47 tier changes (16 Moderate to Suspect, 11 Suspect to Likely Dead, 9 Moderate to Active, 7 Suspect to Active); no additions or removals.

</details>
<details class="cd-more cd-rel" id="vcensus-v3-4"><summary><b>Census v3.4</b><span class="when">2026-07-11</span><span class="ds">Researchers</span></summary>

- Membership tightened: researchers without a single classified-relevant CDR paper are no longer counted or exported. Researchers 147,377 → 88,691.

</details>
<details class="cd-more cd-rel" id="vcensus-v3-3"><summary><b>Census v3.3</b><span class="when">2026-07-11</span><span class="ds">Researchers</span></summary>

- Deterministic pathway tie-break: papers tagged with a specific pathway and General CDR assign the specific one. DAC 1,251 → 4,122 researchers; General CDR 18,066 → 11,123.

</details>
<details class="cd-more cd-rel" id="vcensus-v3-2"><summary><b>Census v3.2</b><span class="when">2026-07-11</span><span class="ds">Researchers</span></summary>

- Tier-2 deduplication: 817 same-person author records merged on identical normalised names plus shared co-authors or institution, with common-name and ORCID-conflict guards. Researchers 148,194 → 147,377.

</details>
<details class="cd-more cd-rel" id="vcensus-v3-1"><summary><b>Census v3.1</b><span class="when">2026-07-11</span><span class="ds">Researchers</span></summary>

- Deduplication and primary-works scope: 561 ORCID-split author records merged, 1,441 upstream-deleted IDs retired, 6,959 historical merges repaired; datasets, supplements, peer-review comments and errata no longer count as papers (−2,002). Researchers 150,203 → 148,194; papers 27,816 → 25,814.

</details>
<details class="cd-more cd-rel" id="vcensus-v3"><summary><b>Census v3</b><span class="when">2026-07-09</span><span class="ds">Researchers</span></summary>

- Monthly refresh pipeline live. 8,328 new papers discovered since April, 3,067 classified CDR-relevant; all author metrics re-enriched; ORCID enrichment for 10,930 new researchers. Researchers 122,674 → 150,203; relevant papers 24,749 → 27,816.

</details>
<details class="cd-more cd-rel"><summary><b>Directory refresh</b><span class="when">2026-06-15</span><span class="ds">Companies</span></summary>

- Monthly refresh: liveliness re-scored, 316 tier changes (205 Active to Moderate, 55 Active to Likely Dead, 41 Active to Suspect); no additions or removals, 1,470 active.

</details>
<details class="cd-more cd-rel" id="vdirectory-v2"><summary><b>Directory v2</b><span class="when">2026-05-22</span><span class="ds">Companies</span></summary>

- Liveliness tier assigned to every company for the first time: 1,182 Active, 428 Moderate, 54 Suspect, 150 Likely Dead of 1,814 in the database; 1,470 active.

</details>
<details class="cd-more cd-rel"><summary><b>Directory v2</b><span class="when">2026-05-11</span><span class="ds">Companies</span></summary>

- Registry data linked to companies: Puro.earth and OffsetsDB issuances (registry presence, issued tonnes, crediting windows) on the company pages.

</details>
<details class="cd-more cd-rel"><summary><b>Directory v2</b><span class="when">2026-04-22</span><span class="ds">Companies</span></summary>

- Database rebuilt from the ground up (19 to 22 April): every v1 entry re-imported with its history, 1,814 companies in the database, 1,471 of them active; four focus buckets (pure-play, division, ecosystem, side business) and Enabling Tech as a pathway of its own (179 companies); about 970 organisations visible, 570 of them pure-play. [Company database update, April 2026](/posts/cdr-industry-update-2026-04/).

</details>
<details class="cd-more cd-rel" id="vdirectory-v1"><summary><b>Directory v1</b><span class="when">2026-04-03</span><span class="ds">Companies</span></summary>

- 825 companies: four new entries in four pathways and four countries. [Directory update, April 2026](/posts/cdr-company-directory-update-2026-04/).

</details>
<details class="cd-more cd-rel" id="vcensus-v2-1"><summary><b>Census v2.1</b><span class="when">2026-03-23</span><span class="ds">Researchers</span></summary>

- Direct air capture classifier recalibrated: 1,312 DAC papers recovered (30 → 1,342 papers, 48 → 3,951 authors).

</details>
<details class="cd-more cd-rel" id="vcensus-v2"><summary><b>Census v2</b><span class="when">2026-03-23</span><span class="ds">Researchers</span></summary>

- Every paper reclassified by title and abstract with a language model; 12,384 non-CDR papers removed (39,278 → 24,749). 11,237 authors left without a CDR paper.

</details>
<details class="cd-more cd-rel" id="vcensus-v1"><summary><b>Census v1</b><span class="when">2026-03-18</span><span class="ds">Researchers</span></summary>

- Initial launch of the CDR Researcher Census: 122,674 authors, 39,278 papers, keyword-based pathway classification.

</details>
<details class="cd-more cd-rel"><summary><b>Directory v1</b><span class="when">2026-03-11</span><span class="ds">Companies</span></summary>

- Health check of all 819 companies (web search, websites, news, hiring, funding): 77% clearly active, 16% with moderate signs of life, 6% suspect; 818 company descriptions written. [Health check, March 2026](/posts/cdr-directory-health-check-march-2026/).

</details>
<details class="cd-more cd-rel"><summary><b>Directory v1</b><span class="when">2026-03-10</span><span class="ds">Companies</span></summary>

- Launch of the CDR Company Directory: 734 companies from 58 countries and 19 removal methods, seeded from Grant Faber's public list, one page per company. [How we built a 734-company CDR directory](/posts/how-we-built-the-cdr-directory/).

</details>

<details class="cd-more"><summary>What the entries are</summary>

A release covers all four tables of the dataset (companies, researchers, papers, shops) and stays available as a folder and a release in the [GitHub repository](https://github.com/dirkpaessler/cdr-databases) and under `/data/v1/<version>/` on this site; the newest is also under `v1/latest/`. Earlier releases stay online as they were published, here and in the copies on GitHub, Hugging Face and Zenodo; a correction or a removal applies from the release in which it is made. Entries before the first release are the version history of the company directory (launched 10 March 2026, rebuilt in April, liveliness tiers since May, monthly refreshes on the 15th) and of the researcher census (launched 18 March 2026); "Census refresh" entries are the monthly database updates, which feed the release around the 15th. Corrections between releases are noted here and applied in the next release.

</details>
