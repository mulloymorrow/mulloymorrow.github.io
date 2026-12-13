---
title: "Read the Business Model Before You Read the Privacy Policy"
description: "A privacy policy tells you what a company says it will do. How it makes money tells you what it needs to do. The second one usually wins."
publishedAt: 2026-12-12
tags:
  - AI Safety
  - Privacy
  - Business Models
  - Healthcare AI
  - Incentives
draft: true
---

# Read the Business Model Before You Read the Privacy Policy

*A privacy policy tells you what a company says it will do. How it makes money tells you what it needs to do. The second one usually wins.*

---

I recently watched Meredith Whittaker, the president of Signal, sit down with Jon Stewart on *The Daily Show*. Most of the interview is about encryption and AI, but one exchange has stayed with me because it explains more about privacy than any policy page I've read.

Stewart asked whether Signal is a nonprofit "because the money is in what they are mining and extracting from us." Whittaker answered, "Bingo." Then she described the model she is pushing against: "The business model in tech, for commercial tech since the '90s, has been collect all the data. Use it to make profiles about people."

That is the whole argument in two sentences. If a company earns money by knowing things about you, it will find reasons to know more. The privacy policy is where that gets described politely.

## What a policy can and can't tell you

A privacy policy is a legal document. It lists what the company is allowed to do, and it is written to leave room for what the company might want to do later. It can change, and it often does.

A business model is harder to rewrite. It is the answer to "who pays, and for what?" If advertisers pay, you are the thing being measured and sold access to. If a data broker or insurer buys the output, you are inventory. If you pay, or a donor pays, the company has a different reason to keep you happy and a different reason to stay out of your business.

Take General Motors. The FTC alleged that GM and OnStar collected drivers' precise location and driving behavior without proper consent and shared it with third parties. A *New York Times* report, as summarized by TechCrunch, showed the data going to data brokers LexisNexis and Verisk. The FTC's complaint said consumer reporting agencies passed it on to insurers, which could mean higher rates or denied coverage. In January 2026 the FTC finalized an order that bars GM from sharing that kind of data with consumer reporting agencies for five years and requires affirmative consent for most collection and sharing. GM sells cars. Nobody buys a car hoping their braking habits get resold. Yet the data was valuable to someone, and that was enough of a pull. (These were allegations that ended in a settled order, not a trial.)

## What I've seen from the inside

I'm the founding CTO of Trellis Health, an AI health company. Before that I led the Home group at Spotify, where we rebuilt the recommender behind most of what people listen to, and I started the data and ML teams at OfferUp. I have spent a lot of my career building ranking and recommendation systems, so here is the part people outside those teams tend to miss.

A recommender does exactly what you tell it to optimize. Nobody writes "exploit the user" in a spec. They write a metric. Time spent, clicks, conversions, retention. The system then finds whatever moves the number. Choosing the target is a product decision, and it is where the business model gets into the code.

At Spotify, one of the shifts I made was to stop thinking of Home as a list of playlists and songs to rank, and to think about what a person is trying to do right now, and rank for that. It is a different question, and it leads to different systems. I'm not claiming that made any company a saint. My point is that the target is a choice, and the choice is shaped by what the business needs to see go up.

You can't see that choice from the outside. You can see how the company gets paid.

## Data that exists can be handed over

Whittaker made a second point that I think is the most important one. Data a company keeps isn't just a business asset. It is something others can ask for. She said that when a platform stores your data, it can be used against you when laws or governments change.

She used the case of Jessica Burgess. Here is what the record shows. Nebraska police investigating the burial of a stillborn fetus served a search warrant on Facebook and Meta in June 2022, and got Messenger conversations between Burgess and her teenage daughter about taking abortion pills and burning the evidence. Burgess pleaded guilty to three felonies: violating Nebraska's abortion law, giving false information to police, and concealing remains. She was sentenced to two years in prison. Meta said the warrants it received before the Supreme Court's *Dobbs* decision did not mention abortion. TechCrunch reported that Meta could have challenged the order and did not.

You can read that case several ways. The part that matters here is simple: those messages could be handed over because Meta had them in a readable form.

Signal's published responses to government requests show the other side. In a 2016 grand jury subpoena, the only things Signal could produce were the time a user registered and the last time they connected. In its March 2026 posting about a more recent subpoena, Signal says it cannot share data it never had. Not collecting something is a stronger privacy promise than any policy sentence, because it doesn't depend on anyone's good behavior later.

## Privacy costs money, and someone has to pay

Signal is open about this. In a 2023 post, Whittaker and Signal's Joshua Lund wrote that Signal is a nonprofit, which means "we don't have investors or profit-minded board members knocking during hard times, urging us to 'sacrifice a little privacy.'" It runs on donations. They also said it is expensive: they estimated Signal would need about $50 million a year to operate by 2025.

I like that honesty because it shows the real trade. Nonprofit status is not the only way to align incentives, and it doesn't guarantee a good product. But "free" with no visible revenue should make you ask where the money is coming from. When the answer is "advertisers" or "data partners," the data is the product.

## Why this matters more with AI, especially in health

Whittaker goes further and argues that today's large-scale AI is a product of the surveillance business model. In the interview, she contends that deep learning is old technology that only became useful once platform monopolies amassed huge amounts of data and compute around 2010, and that the industry has fixated on this one data-hungry kind of AI. Whether or not you buy every beat of that history, the structural pull is real: when models improve with more data, the pressure to collect everything is relentless.

She also said the cost of this gets sharper where the stakes are high, and she named medicine, along with finance and the military, as fields now dealing with "systems that have not been well tested and are not well thought through." She called for democratic limits on where these systems can be used.

I care a lot about AI clinical safety, so I will add my own view. A health product holds some of the most sensitive data a person has. Whether that company earns money from your care, from your subscription, or from selling insight about you to others will shape every decision about what it stores, who sees it, and what it optimizes. A sentence in a privacy policy can't hold up against that on its own.

Health also has a real pull the other way, and it deserves a fair hearing. In the Lindsay Clancy case in Massachusetts, which is still ongoing and where the defense argues postpartum psychosis, her phone notes and searches, what her family saw, and the records of the clinicians at four different providers who were treating her never sat side by side until a murder trial; that trial ended in a mistrial in September 2026, and a retrial is set for March 2027. Sometimes the danger is that the signals never connect, and that tension is exactly why the revenue line matters. A company paid for care has a reason to keep private reflection locked down and share structured clinical signals only with consent; a company paid by data or engagement has every reason to use "safety" and "personalization" as cover to keep everything. I take up how to build that separation in a follow-up post.

## How to read a company's incentives

You don't need to read the policy to start. Ask these:

1. **Who pays?** If you don't, who does, and what are they buying?
2. **Does the company make more money if it knows more about me?** If yes, expect the amount it collects to grow.
3. **Does the product get better when I use it less?** If the business needs more of your time, the incentives are pointed at your attention, not your goals.
4. **What happens to my data if the company is sold, sued, or subpoenaed?** If the answer is "we have it," someone else can ask for it.
5. **Can they hand over what they never collected?** Data minimization beats promises.
6. **What is the metric?** Ask what the product team is trying to move. If you can't find out, that is information too.

A privacy policy is worth reading. But start with the revenue line. It tells you what the company needs from you, and that will tell you what the policy is really protecting.

---

## Sources

- [The Daily Show: "Meredith Whittaker on Privacy & Challenging the Inevitability of AI"](https://youtu.be/YUJCuBx9g94) (YouTube; quotes and claims attributed to Whittaker and Stewart come from the transcript)
- [Signal: "Privacy is Priceless, but Signal is Expensive" (Nov 16, 2023)](https://signal.org/blog/signal-is-expensive/)
- [Signal: Government Requests (2016 and 2026 subpoena entries)](https://signal.org/bigbrother/)
- [The New York Times: "Mother Who Gave Abortion Pills to Teen Daughter Gets 2 Years in Prison" (Sept 22, 2023)](https://www.nytimes.com/2023/09/22/us/jessica-burgess-abortion-pill-nebraska.html)
- [KETV: Burgess sentencing coverage](https://www.ketv.com/article/nebraska-woman-helped-illegally-terminate-pregnancy-sentenced-prison/45265652)
- [Search warrant affidavit, Madison County, Nebraska](https://s3.documentcloud.org/documents/22129545/burgess-search-warrant-cr-22-150.pdf)
- [TechCrunch: "Teen and mom plead guilty to abortion charges based on Facebook data" (July 11, 2023)](https://techcrunch.com/2023/07/11/teen-and-mom-plead-guilty-to-abortion-charges-based-on-facebook-data/)
- [FTC: General Motors LLC Final Decision and Order](https://search.ftc.gov/system/files/ftc_gov/pdf/2423052c4828gmlexisfinalorder.pdf)
- [TechCrunch: "The FTC's data-sharing order against GM is finally settled" (Jan 14, 2026)](https://techcrunch.com/2026/01/14/the-ftcs-data-sharing-order-against-gm-is-finally-settled/)
- [BleepingComputer: "FTC bans GM from selling drivers' location data for five years"](https://www.bleepingcomputer.com/news/security/ftc-bans-general-motors-from-selling-drivers-location-data-for-five-years/)
- [Political.org: "Lindsay Clancy Case Explained: What Happened and Where the Case Stands" (updated Dec. 12, 2026)](https://political.org/explained/lindsay-clancy-case/)
- [Jonie Johnston, PsyD: "Twelve Jurors Couldn't Agree About Lindsay Clancy. And They Knew How the Story Ended." (Sept. 7, 2026)](https://joniejohnstonpsyd.substack.com/p/twelve-jurors-couldnt-agree-about)
- [Boston.com: "Lindsay Clancy: A timeline of the Duxbury mother's mental health treatment" (Feb. 21, 2023)](https://www.boston.com/news/crime/2023/02/21/lindsay-clancy-timeline-duxbury-mother-mental-health-treatment/)
- [Boston 25 News: "Lindsay Clancy's defense seeks ex-husband's cellphone records, additional surveillance footage" (Dec. 12, 2026)](https://www.boston25news.com/news/local/lindsay-clancys-defense-seeks-ex-husbands-cellphone-records-additional-surveillance-footage/EFR22OL6MNEAXLVFJLKPOR7I2A/)
