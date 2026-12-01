'use strict';
// Guides. Each is real prose about the register, not filler: every page has to
// stand on its own if it is the only page a visitor lands on.

module.exports = [
  {
    slug: 'check-if-a-domain-is-available',
    title: 'How to check whether a domain is actually available',
    dek: 'The registrar search box is not a check. It is a sales page with a cache in front of it.',
    body: [
      'A domain is available when the registry that runs the TLD says it holds no record for that string. That is the whole test. Registrar search pages dress this up with suggestions and cross-sells, and most of them cache, so a name that dropped an hour ago can still show as taken on the biggest sites.',
      'The authoritative answer comes from the registry itself. Since 2025 the gTLD registries have to answer RDAP queries, and RDAP answers with a status code: 200 with a JSON record means somebody holds it, 404 means the registry has nothing. There is no account, no key, and no quota contract, which is why a check here is a direct question to the registry rather than a favour from a reseller.',
      'Check more than the name. A 404 on the .com says nothing about a trademark, a company name, or whether the .co.uk is sitting under somebody else. Run the string through the USPTO trademark search and a general web search before you get attached to it.',
      'Finally, check it in the shape you will actually type it: lowercase, no hyphens, and read aloud once. Availability is a floor, not a green light.'
    ]
  },
  {
    slug: 'what-is-rdap',
    title: 'What RDAP is, and why WHOIS is going away',
    dek: 'RDAP is WHOIS rebuilt as a structured API. The internet got a better public register out of it.',
    body: [
      'RDAP stands for Registration Data Access Protocol. It is the replacement for port-43 WHOIS: same public record, delivered as JSON over HTTPS, with a defined schema (RFC 9083) instead of a wall of loosely formatted text that every tool parsed differently.',
      'The practical difference is that RDAP is queryable by software. A WHOIS client opens a TCP socket, sends raw text, and gets whatever the server feels like printing, in a shape that varies per registry and per country. An RDAP client asks a URL and gets fields: registrar, creation event, expiration event, status flags, nameservers.',
      'ICANN made RDAP mandatory for gTLD registries and registrars through its Registration Data Policy, with the requirement taking effect on 28 January 2025, and WHOIS for gTLDs is being retired alongside it. ccTLD operators have adopted it at uneven speed, which is why a universal redirector exists at all.',
      'For anyone doing research, the interesting part is the event history. A creation date in 2003 with an expiry next month and a registrar that only holds inventory is a very different signal from a 2019 registration by a company with a website.'
    ]
  },
  {
    slug: 'how-to-value-a-taken-domain',
    title: 'Reading a taken domain: is it a squatter or a real owner?',
    dek: 'The record tells you most of what you need before you ever email anyone.',
    body: [
      'Most "taken" answers are three different situations wearing the same word. A live business, an investor sitting on inventory, and a name mid-deletion all return 200, and they need completely different responses from you.',
      'Start with the creation date. A registration from last week on a registrar that specialises in bulk is inventory. A registration from 2011 with a matching site, real nameservers, and a certificate is a business and will want real money, if it sells at all. Nameservers tell you a lot: a parking provider means nothing is running, a Cloudflare pair means something is.',
      'Then look at status. `clientTransferProhibited` is normal and just stops theft. `pendingDelete` means the name is days from release and you should backorder rather than negotiate. `redemptionPeriod` means it expired and the owner has a short window to restore it for a fee, so patience can beat an offer.',
      'Registrar matters least but reads loudest: a name held at a parking registrar with an expiry two years out is being defended as an asset. Price your expectations from the dates, not from how much you want the name.'
    ]
  },
  {
    slug: 'approach-a-domain-owner',
    title: 'How to make an offer on a domain without being ignored',
    dek: 'Owners ignore lowballs and distrust brokers. Two lines beat a paragraph.',
    body: [
      'Never open with "is this available?" on a name that clearly is. It signals you have not looked, and it invites a made-up price. Open with the name, a number, and a deadline.',
      'Use the registrar\u2019s public contact or the WHOIS/RDAP email if it is not redacted, and write from a real domain with a real signature. Investors bin anything that looks like a template. Keep it to four sentences: who you are, what you are building, the offer, and how long it stands.',
      'Expect the first counter to be two to five times your number, and do not treat that as an insult; it is a negotiating position, and the domain is worth whatever the alternative name costs you in lost brand equity. Have a walk-away figure before you send anything.',
      'Use a marketplace escrow (Dan, Sedo, Afternic) rather than a direct transfer. It costs a commission and removes the one failure everyone fears: paying first and never receiving the push. If the price passes four figures, an escrow service is not optional.'
    ]
  },
  {
    slug: 'redemption-and-pending-delete',
    title: 'Redemption, pending delete, and the drop window',
    dek: 'Deleted domains move through fixed stages. Miss the sequence and you wait another cycle.',
    body: [
      'When a name expires, the registry does not release it immediately. It enters an auto-renew grace period at the registrar, then a redemption period at the registry (about 30 days for .com), then pending delete (five days), then it is gone.',
      'During redemption the previous owner can restore the name for a fee, usually around $80 to $100, so a name in redemption is not free yet. During pending delete the restore path is closed and the name will drop, but nobody can register it until the clock runs out.',
      'This is where backorders matter. A backorder places a bid on the drop rather than a registration, and competing backorders go to auction after the name is caught. DropCatch, SnapNames, and Dynadot all run this. A hand registration on a name that drops at 19:00 UTC will lose to the catcher every time.',
      'RDAP exposes `pendingDelete` and `redemptionPeriod` in the status field, which is why a checker that only returns taken or available is only half a tool. If a name you want is in either state, set a reminder and backorder it rather than paying an investor.'
    ]
  },
  {
    slug: 'pick-a-tld',
    title: 'Choosing a TLD when the .com is gone',
    dek: 'The extension is a claim about what you are. Make it a true one.',
    body: [
      'If the .com is available, take the .com and stop reading. Everything below is for the case where it is not, which is most cases, on most good names.',
      'Then split by intent. `.io` and `.dev` read as software and are read correctly by the audience that matters, at the cost of being harder to say on a phone call. `.ai` is a category claim now, and a misleading one if there is no model in the product. `.co` is a typo trap for the .com owner\u2019s traffic. `.studio`, `.agency`, and `.shop` describe a business plainly and are cheap, and plain is fine when you sell locally.',
      'Buy the pair if you can. Whatever you pick, register the same string on `.com` when it is cheap, or at least the obvious typo of your choice, and point it at the same place. That is $12 of insurance against funding somebody else\u2019s redirect.',
      'Never run a `.dev` or `.app` name on plain HTTP; both are on the HSTS preload list and browsers will refuse to load the site. Never use a ccTLD you have not read the restrictions on: some require a local presence for the record even if commercial registrations are open.'
    ]
  },
  {
    slug: 'trademark-basics-for-names',
    title: 'Trademark basics before you register a name',
    dek: 'Availability and clearance are different questions. The registry only answers the first.',
    body: [
      'A registry will happily sell you a name that is already a registered mark in your industry. Nobody at the registrar is checking. That is your job, and it costs nothing but time.',
      'Search the USPTO\u2019s Trademark Search for the word, then check the classes that match what you sell. Marks are registered per class, so an identical name in an unrelated class is usually survivable, and an identical name in your own class is usually not. Search the plain word and the one-letter variants of it.',
      'Then search the web and the app stores for the same word in your category, and check the social handles. A 2014 mark that is abandoned is a different risk from one renewed last year; the record shows both the filing and the status.',
      'This is not legal advice and a real clearance search costs a few hundred dollars, which is worth it before you print signage on a name you intend to defend. Before you spend that, though, do the free version properly and drop anything that fails it.'
    ]
  },
  {
    slug: 'radio-test-for-names',
    title: 'The radio test: will anyone spell your name right?',
    dek: 'Every domain gets spoken aloud once, usually to somebody driving.',
    body: [
      'Say the candidate out loud as if booking a table: "it\u2019s Sable and Finch, one word, dot com." If the other person has to ask a follow-up question, the name has a spelling problem, and a spelling problem is a domain problem.',
      'The usual failures are homophones (site/cite, fair/fare), doubled letters that vanish when spoken, `-y` versus `-ie` endings, and anything with a number in it. Hyphens fail hardest, because they cannot be heard at all.',
      'Fix it with the shape of the word rather than the spelling. Short vowel-consonant patterns survive being heard; three-syllable Latinate constructions with a silent letter do not. If you must keep a homophone, buy the variant domains and redirect them.',
      'Run the test on three people who are not you. You have been looking at the word for ten minutes and can no longer hear it.'
    ]
  },
  {
    slug: 'when-your-name-is-taken',
    title: 'Your name is taken everywhere. Now what?',
    dek: 'Three real options, ordered by what they cost you.',
    body: [
      'First, establish whether it is actually taken across the set rather than just on .com. Checking forty candidates at once exists for exactly this: the goal is a shortlist of live options, not one fixed name you are emotionally committed to.',
      'If you will not move, price the alternatives. A prefix or suffix that means something ("get", "try", "hq", "works") is worse than a different name in the same spirit, because you will spend a decade explaining it. A different name in the same spirit costs one afternoon.',
      'If the taken name is genuinely the business, buy it. An offer on a parked name with a 2019 creation date often closes at low three figures, which is less than the design work on a rebrand. Do that through escrow and expect a two-week transfer.',
      'The one option to avoid is the near-miss: changing one letter (`finnch`) or adding a hyphen. Both look like a compromise to every buyer who notices, and everyone notices.'
    ]
  },
  {
    slug: 'backorder-vs-hand-registration',
    title: 'Backorder or wait and hand-register',
    dek: 'If a name is dropping, hand-registration is a coin flip you lose.',
    body: [
      'A backorder is a standing order to catch a specific name at the exact moment it releases. A hand registration is you, at a keyboard, racing everybody else, including automated catchers that fire within milliseconds of the drop.',
      'Use a backorder when the name is in pending delete, when it has history worth having (age, backlinks, type-in traffic), or when more than one party is clearly watching it. Public backorder auctions are visible, so a competing backorder tells you to expect a fight and to set a ceiling before it starts.',
      'Hand-register when the name is already free and unremarkable, or when you are testing twenty candidates and only expect to keep two. Backordering twenty names is wasteful; backordering the one that drops Friday is not.',
      'Backorder fees are usually the registration price plus a catch fee, and the auction can take a good name well past what it is worth. Know your ceiling. The name is not the business.'
    ]
  },
  {
    slug: 'long-names-vs-short',
    title: 'Name length: the honest numbers',
    dek: 'Short is not automatically good, and long is not automatically safe.',
    body: [
      'Two-syllable, five-to-eight-character names are in fashion because they are easy to say, easy to fit on a phone screen, and easy to remember. They are also almost entirely taken on .com, which is the only reason the eight-to-twelve character compound exists.',
      'Compounds work when both halves carry meaning and the join is obvious: something like `stonepier`. They fail when the join creates an accidental word or a bad reading. Read every compound twice, once fast.',
      'Length costs you at the margins: fewer characters fit a table row, a business card, an app icon, a tab title. Past about fourteen characters the name starts being abbreviated by other people, which is the worst outcome, because you do not control the abbreviation.',
      'Aim for six to ten characters, two syllables, no numbers, no hyphens, and a spelling that survives the radio test. That is not a rule about taste; it is the set of constraints that stops the name from costing you money later.'
    ]
  },
  {
    slug: 'bulk-checking-names',
    title: 'The shortlist method: how to check forty names in one pass',
    dek: 'Serial checking is where naming projects die. Batch it.',
    body: [
      'The failure mode of every naming session is the same: the founder finds one candidate, checks it, it is taken, and morale drops by a quarter. Twenty candidates in, they settle for something they do not like.',
      'Batch instead. Write thirty to sixty candidates first, without checking any of them, mixing invented compounds, plain descriptive pairs, and word-plus-suffix forms. Quality matters less at this stage than volume, because the registry is about to cut the list for you.',
      'Then check the whole set across the TLDs you would actually accept, in one pass, and sort by what came back free. Keep the taken ones: their creation dates tell you which of your instincts are landing on names other people already valued, which is useful signal for the second round.',
      'Only then start applying the judgement filters, trademark and radio test included, to the names that survived. Doing judgement first is what makes people fall in love with names they cannot have.'
    ]
  },
];
