AI Automation & Website Feature Blueprint 

## **AI AUTOMATION & WEBSITE FEATURE BLUEPRINT** 

## **Mobile Auto Maintenance & Light Repair** 

_Beebe & Searcy, Arkansas_ 

## Prepared for Kelsea 

_A companion to the Business & Website Bible — this document is just about what AI and automation should and shouldn't do on the site._ 

Page 1 of 35 

AI Automation & Website Feature Blueprint 

## **Table of Contents** 

Page 2 of 35 

AI Automation & Website Feature Blueprint 

## **1. Overall Purpose of AI on the Website** 

The job of AI and automation here is narrow and specific: take the repetitive, information-gathering parts of a phone call and move them onto the website, before you ever pick up the phone. It should not replace your judgment about what to charge, what to take on, or what to decline. Every automated piece below exists to make that judgment faster and better-informed, not to make it for you. 

## **What AI and Automation Should Do** 

- **Reduce phone calls.** Most repeat phone calls are the same five questions — what's wrong, what kind of car, where are you, can you come today, how much will it cost. A good form answers all five before the conversation starts. 

- **Collect better information up front.** Year/make/model, symptoms, photos, and location arrive in one structured submission instead of a scattered text thread. 

- **Help customers choose the right service.** A short set of guided questions points a confused customer toward the right form instead of a vague “my car is making a noise” message. 

- **Pre-screen jobs you shouldn't take.** Transmission work, AC repair, anything that clearly needs a lift — the form should catch these and say so honestly before you ever see the request. 

- **Estimate travel fees.** A city or zip code entered up front maps to a zone, and the zone maps to a travel fee range, automatically. 

- **Give rough quote ranges.** Not a final price — a range, clearly labeled as needing your review, based on service type and basic vehicle info. 

- **Organize photos and vehicle info.** Photos and details land in one place, attached to one request, instead of scattered across texts and missed calls. 

- **Help customers understand what might be wrong.** A symptom-based assistant can point toward likely causes in plain language, the same way a knowledgeable friend would, without diagnosing anything. 

- **Recommend next steps.** Whether that's submitting a quote request, calling instead, or going straight to a shop for something out of scope. 

- **Schedule appointments or appointment requests.** A request, not an automatic booking, at least to start — see Section 10. 

- **Collect deposits.** Once you've approved a quote, a deposit link can be sent automatically instead of you chasing payment. 

- **Send reminders.** Appointment reminders, prep instructions, and payment reminders, sent without you having to remember to do it. 

- **Follow up after jobs.** A thank-you message, a review request, and a maintenance reminder a few months later, all on autopilot. 

- **Ask for reviews.** At the right moment — after a job goes well, not before. 

- **Keep records for future service.** A simple history of what's been done to which vehicle for which customer, so the next visit starts with context instead of from scratch. 

Page 3 of 35 

AI Automation & Website Feature Blueprint 

## **What AI and Automation Should Never Do** 

- **Make final promises.** Every estimate, every range, every “likely cause” needs to carry the same caveat: this is preliminary until you've reviewed the vehicle. 

- **Guarantee a diagnosis.** A symptom checker can narrow possibilities. It cannot tell a customer what's definitely wrong with their car, and it should never use language that implies it can. 

- **Accept a job without your approval.** Every request is a request. Nothing is confirmed, scheduled, or charged until you've actually looked at it. 

- **Decide what's safe or in-scope on its own.** Automation can flag a job as risky or out-of-scope based on rules you set. It should never make that call instead of you — it routes the decision to you, it doesn't make it. 

## **The One-Sentence Version** 

_“The website should do everything it can to make sure that by the time you see a request, you already have what you need to make a fast, confident decision — and nothing more than that.”_ 

## **2. Recommended Build Phases** 

Building all of this at once would be a mistake — both because it's a lot for Kelsea to take on in one pass, and because you'll learn things from real customers in Phase 1 that should shape Phase 2 and beyond. Build in order. Don't skip ahead because a later phase looks more interesting; each phase assumes the one before it is already working and already taught you something. 

## **Phase 1: Launch Automation** 

## **[ BUILD FIRST ]** 

- Smart quote request form 

- Service selection 

- Vehicle info intake 

- Location/address intake 

- Photo upload 

- Basic travel zone calculation 

- Manual review by you 

- Appointment request, not automatic booking 

- Simple deposit option 

- Automated confirmation message 

This phase alone, done well, eliminates most of the repetitive phone calls. Everything after this is refinement, not a new foundation. See Section 23 for the specific MVP to build first within this phase. 

## **Phase 2: Smart Quote Assistant** 

## **[ PHASE 2 ]** 

Page 4 of 35 

AI Automation & Website Feature Blueprint 

- Service-specific questions (Section 5) 

- Rough quote range (Section 7) 

- Minimum job amount logic 

- Travel fee estimate (Section 9) 

- Parts-needed checklist 

- “This requires review” flags (Section 15) 

- Customer-facing estimate language (Section 21) 

- Internal quote summary for you (Section 14) 

## **Phase 3: Scheduling Automation** 

## **[ PHASE 3 ]** 

- Availability blocks 

- Travel buffers 

- Parts pickup buffers 

- Lead-time rules by service 

- Weather reschedule option 

- Same-day request rules 

- Deposit required before final confirmation 

## **Phase 4: Parts Workflow** 

## **[ PHASE 4 ]** 

- VIN/year/make/model/engine intake 

- Suggested parts list by service 

- Internal parts markup calculator 

- Parts deposit 

- Core charge tracking 

- Good/better/best parts options 

- Manual parts confirmation before final quote 

- Parts pickup planning 

## **Phase 5: AI Symptom Helper** 

## **[ PHASE 5 ]** 

- Customer describes problem 

- AI asks follow-up questions 

- AI suggests possible causes 

- AI recommends whether it may fit your services 

- AI tells customer when a full shop, tow, or dealer may be needed 

Page 5 of 35 

AI Automation & Website Feature Blueprint 

- AI routes customer to the right quote form 

This is placed deliberately late. A symptom helper is the most customer-impressive piece and the easiest to get wrong — it needs the service-specific question logic, the risk flags, and real experience with how customers describe problems before it's worth building. See Section 6 for the full design. 

## **Phase 6: Customer Follow-Up System** 

## **[ PHASE 6 ]** 

- Appointment reminders 

- Prep instructions 

- Payment reminders 

- Post-job thank-you message 

- Review request 

- Maintenance reminder 

- Repeat customer tracking 

## **Why This Order** 

Each phase reduces a specific kind of friction, in the order that matters most early on. Phase 1 stops the phone from ringing for basic information. Phase 2 stops you from typing out the same estimate explanation over and over. Phase 3 stops scheduling back-and-forth. Phases 4 through 6 are real valueadds, but none of them work well without the foundation underneath them — a parts workflow is useless without a working intake form, and a symptom helper is risky without the screening logic built in Phases 1 and 2 already in place. 

## **3. Customer Journey With Automation** 

The same 17-step path looks different depending on who's experiencing it. Below is the customer's experience first, then the mirrored internal version showing what's actually happening behind the scenes at each step. 

## **Customer-Facing Flow** 

## **[ CUSTOMER-FACING ]** 

1. Customer clicks “Get a Quote” on the website. 

2. They're asked whether they need maintenance, repair, an inspection, or help figuring out an issue. 

3. They enter their vehicle's year, make, and model. 

4. They enter their location (city, then address). 

5. They choose a specific service or describe their symptoms. 

6. A few specific follow-up questions appear, based on what they chose (see Section 5). 

7. They're invited to upload photos. 

Page 6 of 35 

AI Automation & Website Feature Blueprint 

8. Behind the scenes, the system estimates whether the job looks in-scope, case-by-case, or outof-scope — the customer sees a plain-language version of this, not a raw label. 

9. If possible, a rough estimate range appears, clearly marked as preliminary. 

10. The travel fee or minimum job total for their area is shown. 

11. They choose from a few preferred appointment windows. 

12. They submit the request. 

13. (Behind the scenes, you receive a clean internal summary — see step 13 below.) 

14. (Behind the scenes, you approve, revise, decline, or ask a question — see step 14 below.) 

15. They receive either a final quote or a clear next-step message. 

16. If a deposit is needed, they pay it through a secure link. 

17. Their appointment is confirmed. 

## **Internal Business Flow** 

## **[ INTERNAL ]** 

18. A new request appears in your inbox or dashboard, not a missed call. 

19. The system has already sorted it by service type and flagged the customer's stated goal (maintenance vs. repair vs. “not sure”). 

20. Vehicle details are captured in a structured, scannable format — year, make, model, not a paragraph you have to parse. 

21. Location has already been matched to a travel zone. 

22. Service-specific answers are visible together, not buried in free text. 

23. Any safety or scope risk flags are shown at the top of the summary, not mixed in with the rest (see Section 15). 

24. Photos are attached and viewable without downloading anything. 

25. The system shows its in-scope/case-by-case/out-of-scope read, with the reasoning, so you can override it in five seconds if it's wrong. 

26. A rough quote range is shown alongside the inputs that produced it, so you can sanity-check the math, not just trust it. 

27. The travel fee or minimum for that zone is shown as its own line, not buried in the total. 

28. The customer's preferred windows are visible against your actual calendar. 

29. You see the complete picture in one place — no second message to dig up missing details. 

30. You make one of four calls: accept and send a quote, revise something first, ask the customer a clarifying question, or decline. 

31. Whichever you choose, the system sends the right templated message (Section 13) so you're not typing the same explanation again. 

32. If a deposit applies, the request for it goes out automatically once you've approved the quote. 

33. Once paid, the appointment locks into your schedule with the buffers you've already set (Section 10). 

34. The job, and everything tied to it, now lives in your records for next time (Section 14). 

Page 7 of 35 

AI Automation & Website Feature Blueprint 

## **Why the Two Views Matter** 

The customer should never see how much judgment and manual review is happening on your end — to them, it should feel like a smooth, modern intake process. But every one of those customer-facing steps has a corresponding internal step where you're still firmly in control. That pairing is the whole design philosophy of this blueprint: smooth on the surface, manual where it counts. 

## **4. Smart Intake Form** 

This is the core of Phase 1. Get this form right and most of the rest of the automation in this document becomes optional polish rather than a necessity. The goal is to ask for everything you actually need and nothing you don't — every unnecessary field is a chance for a customer to give up halfway through on their phone. 

## **[ CUSTOMER-FACING ]** 

## **Required Fields** 

|**Field**|**Type**|**Why It's Required**|
|---|---|---|
|Name|Text|Basic identfcaton|
|Phone|Phone|Primary contact method for most customers|
|Email|Email|Writen estmates, confrmatons, receipts|
|Service address or locaton|Address/text|Needed for travel zone and access planning|
|City|Dropdown|Fast frst-pass zone estmate before a full address is<br>typed|
|Vehicle year|Number|Afects parts, access, and likely conditon|
|Make|Dropdown/text|Core vehicle identfcaton|
|Model|Text|Core vehicle identfcaton|
|Engine size, if known|Text|Helpful for parts and labor estmate, not always<br>known|
|VIN|Text, optonal but<br>encouraged|Best single source of truth for exact parts/specs|
|Mileage|Number|Context for wear-related issues and maintenance<br>tming|
|Does it run and drive?|Yes/No/Sort of|Major branching queston — afects access, towing,<br>scheduling|
|Service needed|Dropdown|Routes to the right service-specifc questons<br>(Secton 5)|
|Descripton of issue|Free text|Captures anything the dropdown doesn't|
|Warning lights|Checkbox list|Quick safety and diagnostc signal|



Page 8 of 35 

AI Automation & Website Feature Blueprint 

|**Field**|**Type**|**Why It's Required**|
|---|---|---|
|Preferred appointment window|Mult-select|Feeds scheduling without a back-and-forth|
|Consent to text/call|Checkbox|Required before you can text estmates/updates|
|Agreement that estmates require<br>fnal confrmaton|Checkbox|Sets expectatons before submission — this is your<br>liability protecton|



## **Optional Fields** 

|**Field**|**Type**|**Why It Helps**|
|---|---|---|
|Photos|Upload|Speeds up your read on the job signifcantly|
|Video|Upload|Useful for noises/intermitent issues photos can't<br>capture|
|License plate|Text|Sometmes faster than VIN for a quick lookup|
|Recent repairs|Free text|Context that can rule things in or out|
|Parts already purchased|Yes/No + text|Afects pricing model (Secton 8) and scheduling|
|Budget concerns|Free text|Helps you frame the estmate conversaton, not a<br>commitment|
|Urgency level|Dropdown|Feeds scheduling and same-day fee logic|
|Vehicle locaton type|Dropdown<br>(home/work/scho<br>ol/church/apartm<br>ent/lot)|Access and permission screening|
|Permission to work there|Yes/No/Not sure|Avoids arriving somewhere you can't actually work|
|Parking surface fat and safe|Yes/No/Not sure|Direct safety screen, tes to Secton 15|
|Enough space around vehicle|Yes/No/Not sure|Same purpose as above|



## **Layout Guidance** 

Don't put all of this on one screen. A multi-step form that reveals the next few fields only after the current ones are filled in feels far shorter than a single long page, even when the total field count is identical. 

- **Step 1 — Contact:** Name, phone, email. Get this first so an abandoned form still gives you a way to follow up. 

- **Step 2 — Vehicle:** Year, make, model, engine, VIN (optional), mileage, runs/drives. 

- **Step 3 — Location:** City, then address, then the access/permission/surface questions. 

- **Step 4 — Service:** Service dropdown, which immediately reveals the relevant Section 5 questions. 

- **Step 5 — Extras:** Photos, video, urgency, budget notes — framed as optional but helpful. 

Page 9 of 35 

AI Automation & Website Feature Blueprint 

- **Step 6 — Scheduling & Consent:** Preferred windows, text/call consent, and the finalconfirmation agreement, right before the submit button. 

A visible progress indicator (“Step 3 of 6”) measurably reduces abandonment on multi-step forms — it's worth the small extra build effort. 

## **5. Service-Specific Question Logic** 

Once a customer picks a service on the intake form, the form should immediately reveal a short, specific set of follow-up questions instead of relying on the general description field. This is what makes the difference between a request you can act on right away and one that needs a phone call to fill in the gaps. 

## **[ CUSTOMER-FACING ]** 

## **Brakes** 

- Front, rear, or not sure? 

- What are you noticing — noise, grinding, squeaking, pulsating, soft pedal, or a warning light? 

- Is it safe to drive right now? 

- Does the vehicle have an electronic parking brake? 

- Have pads or rotors already been purchased? 

- Can you send a photo of the wheel/brake area? 

## **Oil Changes** 

- What type of oil does it use, if known? 

- Engine size? 

- Any oil leaks you've noticed? 

- Is it a European vehicle? 

- Is it a diesel? 

- How many miles since the last oil change? 

- Can the vehicle be parked on level ground for the appointment? 

## **Battery / No-Start** 

- Does it click when you try to start it? 

- Does it crank but not start? 

- Do the dash lights and accessories come on normally? 

- How old is the current battery, if known? 

- Has it been jump-started recently? 

- Is the battery easy to access, or buried under other components? 

Page 10 of 35 

AI Automation & Website Feature Blueprint 

## **Suspension** 

- What kind of noise are you hearing? 

- Which side does it seem to come from? 

- When does it happen — over bumps, turning, braking, all the time? 

- Is there clunking, bouncing, pulling to one side, or uneven tire wear? 

- Any visible rust on the suspension components? 

- Is the vehicle lifted or lowered? 

- Can you upload photos of the area? 

## **Flat Tire Help** 

- Is the tire still on the vehicle, or already off? 

- Is a spare tire available? 

- Is the locking lug key available, if your vehicle has one? 

- Is the vehicle currently on a safe, flat surface? 

- Do you need the wheel taken to a tire shop for repair or replacement? 

- If so, roughly how far is your preferred tire shop from the vehicle? 

## **Check Engine Light** 

- Is the light solid or flashing? (A flashing light is more urgent — see the safety triggers in Section 6.) 

- Is the car running rough? 

- Any misfire, shaking, or hesitation? 

- Has anyone done recent work on the vehicle? 

- Is it safe to drive right now? 

- Are you expecting a full diagnosis, or just a code read and explanation? 

## **Why This Matters More Than It Looks Like It Does** 

Every one of these questions is something you'd otherwise ask over the phone, usually more than once because the first answer was incomplete. Capturing them in writing, attached to a specific request, means the internal summary you receive (Section 14) already has the answer instead of a blank you have to chase down. 

## **6. AI Symptom Helper** 

This is for the customer who lands on the site not knowing what service they need — they just know something is wrong. It's also the riskiest piece of automation in this whole blueprint to get wrong, which is why it's scheduled for Phase 5 (Section 2) rather than launch. By the time you build it, you'll have real examples from actual customer requests to calibrate the wording against. 

**[ PHASE 5 ]** 

Page 11 of 35 

AI Automation & Website Feature Blueprint 

## **The Questions It Asks** 

- What are you noticing? 

- When does it happen? 

- Is there a sound, smell, warning light, vibration, leak, or starting problem? 

- Where does it seem to come from? 

- Did anything happen recently — a pothole, a repair, a long trip? 

- Is the vehicle safe to drive right now? 

## **Likely Culprits, by Symptom — With Urgency Built In** 

This is the heart of what makes the symptom helper actually useful rather than just a glorified contact form: once the customer describes what they're noticing, the assistant should name a few likely culprits in plain language and immediately pair each one with how urgent it actually is. A code or symptom alone doesn't tell a customer what to do next — the urgency framing does. An EVAP code and a failing wheel bearing might both show up as “something's not right,” but one can usually wait for a scheduled visit and the other genuinely can't. 

|**Symptom / Code Family**|**Likely Culprits (Plain Language)**|**Urgency Tier**|
|---|---|---|
|EVAP system code (loose gas cap,<br>small leak in the fuel vapor system)|Ofen a loose or worn gas cap, or a<br>small leak in the fuel vapor system|Low urgency — usually fne to<br>schedule normally, not an<br>emergency|
|Wheel bearing noise (humming or<br>grinding that changes with speed or<br>turning)|A worn or failing wheel bearing|Safety concern — can fail<br>suddenly and afect<br>steering/control; recommend<br>prompt atenton, not<br>indefnite delay|
|Strut or shock noise (clunking or<br>bouncing over bumps)|Worn struts, shocks, or related<br>hardware|Monitor, schedule soon —<br>afects ride and handling but<br>rarely fails without warning<br>the way a bearing can|
|Brake grinding with normal pedal<br>feel|Worn-out brake pads, possibly into<br>the rotor|Monitor, schedule soon — get<br>it looked at promptly, but a<br>normal pedal usually means<br>it's not an immediate<br>emergency|
|Brake pedal sof or sinking to the<br>foor|Possible brake fuid loss or a hydraulic<br>issue|Safety concern — stop driving,<br>see the safety trigger language<br>below|
|Misfre / rough idle, steady check<br>engine light|Ofen spark plugs, igniton coils, or a<br>related igniton-system issue|Monitor, schedule soon — can<br>ofen stll be driven carefully<br>short distances, but shouldn't<br>be ignored long-term|
|Misfre with a fashing check engine<br>light|A more serious misfre that can<br>damage the catalytc converter if|Safety concern — minimize<br>driving, see the safety trigger|



Page 12 of 35 

AI Automation & Website Feature Blueprint 

|**Symptom / Code Family**|**Likely Culprits (Plain Language)**|**Urgency Tier**|
|---|---|---|
||contnued|language below|
|Batery / no-start, slow crank|Weak or failing batery, or a charging<br>system issue|Low to moderate urgency —<br>inconvenient, rarely<br>dangerous, but can leave<br>someone stranded|
|Tire wear uneven on one edge|Alignment or suspension wear|Monitor, schedule soon —<br>worth addressing before it<br>accelerates tre wear further|
|Burning smell with no other<br>symptoms<br>|Could be several things — a slipping<br>belt, an electrical issue, or a brake<br>dragging<br>|Safety concern — treat any<br>unexplained burning smell<br>seriously, see the safety<br>trigger language below<br>|



This table is a starting point, not a finished medical-style reference — expand it as real customer conversations teach you which symptom descriptions come up most often in the Beebe/Searcy area. Keep the same structure for any addition: a plain-language culprit, paired immediately with an honest urgency tier. 

## **The Three Urgency Tiers, Defined** 

Every culprit named in the table above gets sorted into one of three tiers. Keeping this consistent matters more than getting any single symptom perfectly classified — a customer should be able to learn what each tier means and trust it. 

- **Safety concern — needs attention now.** Something that could fail suddenly, get worse quickly, or affect the customer's ability to safely control the vehicle (a wheel bearing, a soft brake pedal, a flashing check engine light). Pairs with the safety trigger language below. 

_“What you're describing sounds like something that shouldn't wait. I'd recommend getting it looked at as soon as you reasonably can.”_ 

- **Monitor, schedule soon — not an emergency, but don't ignore it.** Something that's genuinely a problem and will likely get worse or more expensive over time, but isn't likely to fail catastrophically without warning (worn struts, brake pads with normal pedal feel, a steady misfire). 

_“This is worth getting on the schedule in the next little while — not an emergency, but not something to put off indefinitely either.”_ 

- **Low urgency — fine to schedule normally.** Something minor, inconvenient, or unlikely to cause a safety problem even if it sits for a while (an EVAP code from a loose gas cap, a burnt-out bulb). 

_“This is a pretty minor one — totally fine to schedule whenever works for you.”_ 

Note what every one of these tiers still avoids: a confident diagnosis. “Sounds like something that shouldn't wait” is an urgency judgment, not a claim about what's definitely broken — the distinction matters both for honesty and for the language guardrails described below. 

Page 13 of 35 

AI Automation & Website Feature Blueprint 

## **How It Classifies the Request** 

Based on the answers, the assistant sorts the request into one of four buckets, each with a different next step: 

- **Likely a service I offer.** Routes directly to the matching service-specific form (Section 5). 

- **Maybe a service I offer, after review.** Routes to the general quote form with a note flagging it for your judgment call. 

- **Out of scope / needs a shop.** Tells the customer plainly and, where possible, suggests the kind of shop that handles it — without naming a specific competitor. 

- **Safety concern / may need a tow.** Triggers the safety language below immediately, before anything else. 

## **Language It Should Use** 

Every response needs to sound like a knowledgeable person thinking out loud, not a diagnostic authority. These phrases aren't decoration — they're the legal and practical guardrail that keeps this tool useful instead of risky: 

_“This could point to…”_ 

_“This may be something I can help with…”_ 

- _“I would need to confirm after reviewing the vehicle details…”_ 

- _“This may need a full shop or tow…”_ 

Notice what's absent from all four: a definite verb. Nothing here says “is,” “will,” or “definitely.” That's deliberate, and it should hold even when the symptom seems obvious to you. A customer screenshotting “Claude/the website told me it was definitely my brakes” is exactly the failure mode this section exists to prevent. 

## **Safety Triggers — Stop and Say So Immediately** 

These symptoms should interrupt the normal flow entirely. When one of these appears in an answer, the assistant should immediately tell the customer not to keep driving or to seek help right away, before continuing with anything else: 

- Flashing check engine light 

- Brake pedal goes to the floor 

- Severe overheating 

- Oil pressure warning light 

- Major fluid leak 

- Wheel feels loose 

- Loud grinding combined with unsafe braking 

- Strong fuel smell 

- Smoke from the vehicle 

- Vehicle will not steer normally 

Page 14 of 35 

AI Automation & Website Feature Blueprint 

_“What you're describing sounds like it could be unsafe to keep driving. Please don't continue driving the vehicle — if you're not somewhere safe, consider calling for a tow or roadside help now. I'm glad to take a look once it's safe to do so.”_ 

This message should appear even if it means the customer doesn't finish filling out the form. A completed lead is worth far less than someone driving away safely. 

## **7. Rough Quote Calculator** 

This is the customer-facing output of the math described in Section 8. It exists to give a real number, not just a vague “contact us for pricing,” while still leaving you complete room to adjust once you've actually seen the vehicle. 

## **[ PHASE 2 ]** 

## **Inputs It Uses** 

- Service type 

- Vehicle year/make/model 

- Engine size, if known 

- Location/distance from the Beebe/Searcy core area 

- Parts needed (estimated, not confirmed) 

- Labor range for that service 

- Minimum mobile visit threshold 

- Travel fee for the matched zone, or a per-mile calculation 

- Parts markup percentage 

- Shop/tool fee (flat percentage of the invoice) 

- Disposal fee, where applicable 

- Sales tax, based on the customer's city/county 

- Difficulty flags (rust, tight access, electronic parking brake, etc.) 

- Urgency (same-day requests) 

- Lead time required 

- Whether the customer is supplying their own parts 

## **What It Produces** 

|**Output**|**Descripton**|
|---|---|
|Customer-facing rough range|A dollar range, not a single number, clearly labeled as<br>preliminary|
|Internal estmate breakdown|The same range broken into labor, parts, travel, shop<br>fee, disposal fee, tax, and other fees, for your eyes<br>only|



Page 15 of 35 

AI Automation & Website Feature Blueprint 

|**Output**|**Descripton**|
|---|---|
|Travel fee estmate|Shown as its own line so the customer understands<br>what it's for|
|Parts estmate placeholder|A rough number based on typical part costs for that<br>service — not a quote on a specifc part|
|Sales tax line|Calculated and shown separately, since Arkansas taxes<br>both labor and parts on vehicle repair work — see<br>Secton 8 for the specifcs|
|“Requires manual review” warning|Shown whenever a risk fag (Secton 15) or missing<br>informaton makes the range unreliable|



## **Customer-Facing Language Around the Range** 

_“Based on what you've told us, a job like this typically runs $X–$Y before tax. This is a starting estimate, not a final price — the exact number depends on your vehicle's specific parts, condition, and what we find once we take a look.”_ 

Never present the range as a quote. “Estimate,” “range,” and “starting point” are the right words. “Quote,” “price,” and “total” are not, until you've actually confirmed it yourself. 

## **8. Internal Pricing Calculator Logic** 

This is the actual math behind Section 7, written the way Kelsea would need it to build the calculator — as named variables and formulas rather than prose. The rate and markup numbers below come from the main Business & Website Bible, Section 17, which were benchmarked against national mobile mechanic data, the rural-Arkansas independent shop range, and Gerald's Garage locally ($120/hr standard, $192/hr customer-supplied parts, roughly 86% parts markup) — landing below Gerald's while still well above a first-year rate. 

## **[ INTERNAL ]** 

## **Variables** 

|**Variable**|**Meaning**|
|---|---|
|base_service_call_fee|Flat fee for showing up, regardless of job size|
|minimum_mobile_job_total|The foor below which a quote is raised, by zone|
|labor_rate|$85–$105/hr standard, or $105–$130/hr if the<br>customer supplies parts|
|estmated_labor_hours_low|Low end of the expected tme range for the service|
|estmated_labor_hours_high|High end of the expected tme range for the service|
|travel_fee|Flat zone-based fee, OR a per-mile calculaton — see<br>distance_fee below|



Page 16 of 35 

AI Automation & Website Feature Blueprint 

|**Variable**|**Meaning**|
|---|---|
|distance_fee|$1.00–$1.50 per mile beyond the frst 10 miles from<br>Searcy, grounded in the 2026 IRS business mileage<br>rate of 72.5¢/mile as a cost foor|
|parts_cost|Your actual cost for the part(s), once known or<br>estmated|
|parts_markup_percentage|35%–50% (well under Gerald's ~86%, but materially<br>more than a bare-bones markup)|
|parts_handling_fee|Flat fee alternatve to percentage markup, for some<br>part types|
|shop_tool_fee_percentage|5%–8% of the total invoice — a fat percentage<br>covering consumables (brake cleaner, gloves, rags)<br>and a running tool-replacement allowance for tools<br>that break or only get used once|
|disposal_fee|Covers oil/brake component disposal where<br>applicable — see the disposal fee calculator below|
|sales_tax_rate|Arkansas state rate (6.5%) plus the local rate for the<br>customer's city/county — see the tax calculator below|
|urgency_fee|Added for same-day or rush requests|
|difcult_access_fee|Added for rust, tght access, or unusual vehicle layout|
|electronic_parking_brake_fee|Added when a scan-tool service mode step is required|
|customer_parts_risk_fee|Refected as a higher labor_rate rather than a<br>separate fee — see the main Business & Website<br>Bible, Secton 17|
|deposit_required|Boolean — true above a cost threshold or for far-zone<br>jobs|
|fnal_review_required|Boolean — true whenever a risk fag is present<br>(Secton 15)|



## **Sample Formulas** 

|**Formula**|**Meaning**|
|---|---|
|estmated_labor = labor_rate ×<br>labor_hours|Core labor cost for a given hours estmate|
|parts_price_to_customer =<br>parts_cost × (1 +<br>parts_markup_percentage)|What the customer is charged for a sourced part|
|shop_tool_fee = (labor +<br>parts_price_to_customer) ×<br>shop_tool_fee_percentage|Applied to the labor + parts subtotal, before tax|



Page 17 of 35 

AI Automation & Website Feature Blueprint 

|**Formula**|**Meaning**|
|---|---|
|distance_fee = max(0,<br>miles_one_way − 10) ×<br>per_mile_rate|Per-mile add-on beyond the frst 10 free miles|
|subtotal = labor +<br>parts_price_to_customer +<br>travel_fee (or distance_fee) +<br>shop_tool_fee + disposal_fee +<br>applicable_fees|Everything before tax|
|sales_tax = subtotal ×<br>sales_tax_rate|Arkansas taxes labor and parts together on vehicle repair — apply the<br>rate to the full subtotal, not just parts|
|quote_low = subtotal_low +<br>sales_tax_low|Botom of the customer-facing range, tax included|
|quote_high = subtotal_high +<br>sales_tax_high|Top of the customer-facing range, tax included|
|if quote_low <<br>minimum_mobile_job_total:<br>quote_low =<br>minimum_mobile_job_total|Minimum rule — never quote below the zone foor|
|if zone != core_zone and<br>quote_high <<br>minimum_mobile_job_total: fag<br>for bundling or decline|Farther-travel rule — protects against a long drive for a small job|



## **Sales Tax Calculator** 

Arkansas taxes vehicle repair as a service — and taxes labor and parts together, not just parts. The state rate is 6.5%, and most cities and counties add a local rate on top, bringing the statewide average combined rate to roughly 9.2%, though it varies by exact jurisdiction (Searcy, Beebe, and the surrounding towns each have their own local rate). 

- **How it should work:** The calculator looks up the combined rate for the customer's city (a simple lookup table, not a live API, is plenty accurate at this scale) and applies it to the full subtotal — labor, parts, shop fee, and travel fee together — not just the parts line. 

- **Why this matters:** Quoting a number that doesn't include tax, then adding 9%+ as a surprise at the end, is exactly the kind of thing that erodes the trust this business is built on. Show the tax line from the very first estimate, even the rough one. 

_“Estimate: $180–$240, plus applicable sales tax.”_ 

Confirm your specific city/county combined rate with the Arkansas Department of Finance and Administration before finalizing this in the live calculator — local rates do change, and getting this number wrong is a compliance issue, not just a pricing one. 

Page 18 of 35 

AI Automation & Website Feature Blueprint 

## **Shop / Tool Fee Calculator** 

This is the practical version of a shop supplies fee that traditional shops build into their overhead automatically — you don't have a shop, but you do have the same real costs: brake cleaner, gloves, rags, and the tools that randomly break or that you only end up using once or twice. 

- **Suggested rate:** 5%–8% of the labor + parts subtotal, applied to every invoice without exception, the same way the trip fee is non-negotiable (Section 17 of the main Business & Website Bible). 

- **What it's for:** Treat this as a running tool-replacement and consumables fund rather than pure profit — it's the mechanism that lets you replace a broken tool or buy a one-off specialty tool without that cost eating directly into a single job's margin. 

- **How to present it:** It doesn't need a customer-facing explanation as detailed as parts markup — a simple labeled line item (“Shop supplies: $X”) is standard practice at traditional shops too, and customers generally don't push back on it. 

## **Disposal Fee Calculator** 

Most jobs that generate waste — oil changes, brake jobs, batteries — have a small, fairly predictable disposal cost. Build this as a simple per-service lookup rather than a calculation: 

|**Waste Type**|**Typical Disposal Fee**|
|---|---|
|Used oil/flter|$5 – $10 (many parts stores accept used oil for<br>recycling at low or no cost — confrm locally)|
|Brake components/pads|$5 – $10|
|Old batery|Ofen covered by the core charge/exchange rather<br>than a separate disposal fee|
|Tires (in the rare case you're involved in disposal)<br>|$5 – $15, typically handled by the tre shop instead<br>|



Confirm actual local disposal costs and options in White County once you're operating — these are reasonable placeholder figures, not verified local pricing. 

## **How Kelsea Would Wire This Up** 

In practice, this becomes a small set of lookup tables (one row per service, with its labor hour range and typical parts cost; one row per city for tax rate; one row per waste type for disposal) feeding into the formulas above. The service dropdown on the intake form selects the labor/parts row; the city field selects the tax rate; the rest is arithmetic. This doesn't require a complex backend — a spreadsheetbacked lookup (Airtable or Google Sheets, see Section 20) is genuinely sufficient at this scale. 

## **9. Travel Fee Automation** 

Beebe is the technical home base, but in practice Beebe and Searcy function as a single core area — your community ties through church, Harding, and word of mouth run heavily through Searcy, even though your address is in Beebe. The zone logic below treats them as one zone for that reason. 

**[ PHASE 1–2 ]** 

Page 19 of 35 

AI Automation & Website Feature Blueprint 

## **Travel Zones** 

|**Zone**|**Areas**|**Travel Approach**|**Notes**|
|---|---|---|---|
|Core Zone|Beebe & Searcy|No added travel fee|Your bread-and-<br>buter area — most<br>days should be<br>built around jobs<br>here|
|Nearby Zone|Judsonia, Bald Knob, Kenset,<br>Higginson, possibly Ward/Austn|Modest fat travel fee|Comfortable<br>extension of the<br>core area|
|Mid Zone|Cabot, Jacksonville, Vilonia,<br>Conway|Higher fat fee or job-size<br>dependent|Worth it for bigger<br>jobs or bundled<br>visits, not small<br>one-ofs|
|Farther Zone|Litle Rock and similar|Large fee or minimum<br>total required|Only for bigger jobs<br>or multple vehicles<br>at one stop|



## **How the Website Calculates This, by Build Stage** 

- **At launch — city dropdown.** A simple dropdown of known cities, each pre-mapped to a zone. Fast to build, easy for a customer to use, accurate enough for a rough estimate. 

- **Soon after — full address input.** Once the dropdown is working, accept a full address so you can sanity-check actual drive distance before confirming. 

- **Same era — ZIP code fallback.** Useful for customers who aren't sure which dropdown option fits, or for areas just outside your listed towns. 

- **Eventually — Google Maps API.** Real drive-time calculation instead of a static zone guess. Worth doing once volume justifies the added build complexity — not a Phase 1 requirement. 

- **Always — manual review.** Regardless of how the estimate is calculated, you still see the actual address and confirm the zone makes sense before anything is finalized. 

## **Rules to Build In** 

- Do not allow a small, low-value job to be submitted for the Farther Zone without a warning that a minimum applies. 

- Set a minimum job total for the Mid and Farther Zones, separate from the Core Zone minimum. 

- Encourage bundling — if a customer in the Mid or Farther Zone requests a small job, suggest they mention any other vehicle issues so multiple things can be handled in one trip. 

- Encourage multiple vehicles at one location — a discount or simple note (“Bringing more than one vehicle? Let us know — it often works out better for everyone.”) pays for itself in betterscheduled days. 

- Either charge the travel fee as its own visible line, or fold it into the total — but pick one and be consistent across the whole site. 

Page 20 of 35 

AI Automation & Website Feature Blueprint 

- Add a travel buffer to the scheduler (Section 10) so two appointments aren't booked back-toback across zones with no drive time in between. 

## **10. Scheduler Automation** 

The scheduler's job is to cut down the back-and-forth of finding a time that works, without ever locking you into an appointment you haven't actually agreed to. “Request an appointment”, not “book an appointment”, should be the operating principle through at least Phase 3. 

## **[ PHASE 3 ]** 

## **What It Should Include** 

- Preferred appointment windows (morning/afternoon/evening) instead of exact time slots, at least at first 

- Earliest available day, shown based on your actual current schedule 

- Urgency level, captured from the intake form and used to flag same-day requests 

- Lead time rules based on service type (see table below) 

- A requirement that parts are confirmed before a job is actually booked, not just requested 

- A travel buffer between appointments, sized to the distance between zones 

- A setup/cleanup buffer added to every job's blocked time, not just the labor estimate 

- A weather delay policy, with a simple way to notify affected customers at once 

- A same-day request fee, separate from and in addition to standard pricing 

- A deposit required before the appointment becomes a final, confirmed booking 

## **Service Lead-Time Examples** 

|**Service**|**Typical Lead Time**|
|---|---|
|Oil change, flters, wipers, bulbs|Ofen quick — same-day or next-day possible if parts are on hand|
|Batery replacement|Quick if the batery is readily available locally|
|Brakes|Requires parts confrmaton frst — not same-day unless parts are already<br>in hand|
|Suspension (general)|Requires review before scheduling|
|Struts, control arms, wheel<br>bearings|Requires review and typically a longer lead tme given parts sourcing and<br>job length|
|Farther-zone locatons|Require a larger tme block, ideally grouped with other jobs in the same<br>trip|



## **The Booking Sequence** 

35. Customer selects preferred windows on the intake form. 

36. You review the request and confirm a specific day/window works, or propose an alternative. 

Page 21 of 35 

AI Automation & Website Feature Blueprint 

37. If parts are involved, they're confirmed as available before the appointment is treated as anything more than tentative. 

38. A deposit request goes out, if applicable. 

39. Once the deposit is paid, the appointment locks in, with buffers applied automatically around it. 

40. The customer receives a confirmation with prep instructions (Section 13, Section 17). 

## **11. Deposit and Payment Automation** 

Money is the one area where automation should feel effortless to the customer and airtight to you. Get the policy language right once, in writing, and the automation just executes it consistently. 

## **[ PHASE 1, EXPANDED IN PHASE 3 ]** 

## **What to Build** 

- Online deposit collected before the appointment is treated as confirmed 

- A separate parts deposit, collected when you're the one purchasing an expensive part on the customer's behalf 

- A travel deposit for Mid/Farther Zone jobs, protecting you against a long drive followed by a cancellation 

- No-show protection — a clear policy, backed by the deposit, rather than an awkward in-person conversation 

- A written cancellation policy with a specific notice window 

- Clear refund conditions, decided in advance rather than improvised in the moment 

- Accepted final payment methods, stated up front 

- Automatic customer receipt on payment 

- An invoice sent automatically after job completion 

## **Tool Recommendation** 

Stripe and Square are both reasonable choices for a business this size; either handles online deposits, inperson payment, and receipts without much custom build work. Square tends to feel more natural if you also want a simple in-person card reader for final payment at the job site; Stripe tends to be the more flexible choice if most payment links are sent and paid remotely. Either is a fine starting choice — don't over-research this decision. 

## **Handling the Cases That Don't Go as Planned** 

- **If the job changes after inspection:** Pause, send a revised quote, and require a fresh approval before continuing — the original deposit applies toward the new total, it isn't forfeited or recollected from scratch. 

- **If you decline the job after inspection:** Refund the deposit in full, minus the trip fee if you've already traveled there (this should be stated plainly in your cancellation policy so it's not a surprise). 

Page 22 of 35 

AI Automation & Website Feature Blueprint 

- **If parts are wrong or unavailable:** Communicate immediately, offer to reschedule once the correct part is in hand, and don't charge for time not yet spent. 

- **If the customer supplies their own parts:** No parts deposit applies, but the higher customersupplied-parts labor rate (see the main Business & Website Bible, Section 17) is reflected in the quote from the start, not added as a surprise later. 

## **12. Parts Lookup and Parts Estimate Workflow** 

This is the section to be most realistic about. Live, automatic parts lookup across multiple suppliers is a genuinely hard engineering problem — the kind that even well-funded shop-management software companies struggle to do reliably. Don't let Kelsea sink weeks into chasing a fully automated version before it's actually needed. 

## **[ PHASE 4 ]** 

## **Realistic Options, in Order of Effort** 

- **Basic version (start here):** The website collects vehicle info — year, make, model, VIN if available — and you manually look up parts yourself once the request comes in. This is not a weakness; it's the right amount of automation for the actual problem, which is information collection, not live inventory. 

- **Better version:** The internal summary includes ready-made search links for AutoZone, O'Reilly, Advance Auto Parts, NAPA, and RockAuto, pre-filled with the vehicle's year/make/model where the site supports it. This doesn't return live prices, but it turns a multi-tab manual search into one click per site. 

- **Advanced version, if it ever makes sense:** An API-based parts lookup, if a supplier ever offers one with reasonable terms. As of this writing, treat this as a someday option, not a near-term plan — most retail auto parts sites don't offer a clean public API for this kind of lookup, and unofficial scraping carries real reliability and legal risk (see the warning below). 

## **VIN Handling** 

- A VIN decoder integration can auto-fill year/make/model/engine from a typed VIN, which reduces typos and speeds up the form — a reasonable Phase 4 addition, not a launch requirement. 

- Allow customers to upload a photo of their VIN sticker (driver's door jamb or dashboard) as an alternative to typing it — some customers won't know where to find it otherwise. 

## **Good / Better / Best, and Customer Approval** 

41. Once you've identified the part options, present a simple good/better/best choice where it makes sense (brake pads, batteries). 

42. The customer approves a tier before you purchase anything. 

43. If the part is above your set deposit threshold, the customer pays a parts deposit before you buy it. 

44. You purchase, and the job moves into the confirmed-scheduling stage. 

Page 23 of 35 

AI Automation & Website Feature Blueprint 

## **Important Warnings** 

- **Do not scrape supplier websites illegally or unreliably.** Beyond the legal risk, scraped data goes stale fast and erodes trust the moment a price or availability is wrong. 

- **Do not promise part availability until it's actually confirmed.** A part “showing in stock” online is not the same as a part being in your hand. 

- **Do not quote a final price based only on a guessed part.** Every customer-facing quote should carry the same “pending parts confirmation” language until you've actually sourced the part. 

- **Build in core charges, returns, and wrong-part risk from day one.** These are routine, not exceptions, and the workflow should expect them rather than treat each one as a special case. 

- **Build in the cost of an extra trip.** If a part requires a second dedicated trip to pick up, that's a real cost — reflect it in the pricing model (Section 8), don't absorb it silently. 

## **13. Automated Customer Messages** 

These are ready to use, written in the same voice as the rest of the site — local, plain, and a little informal, the way you'd actually text someone in Searcy, not the way a national chain would. Adjust the specifics, but try to keep the tone. 

## **[ CUSTOMER-FACING ]** 

## **QUOTE REQUEST RECEIVED** 

_Got your request — thanks for reaching out! I'll take a look and get back to you shortly with next steps._ 

## **MORE INFORMATION NEEDED** 

_Quick question before I can put together an estimate: [specific question]. Once I hear back I can get you a number._ 

## **PHOTOS REQUESTED** 

_Could you send a couple of photos of [area]? That'll help me get you a more accurate estimate without needing to guess._ 

## **ESTIMATE RANGE PROVIDED** 

_Based on what you've shared, this typically runs $X–$Y. That's a starting estimate — I'll confirm the exact number once I've seen the vehicle in person._ 

## **FINAL QUOTE READY** 

_Here's your quote: $X for [service], including parts and the visit. Let me know if you'd like to move forward and we'll get you scheduled._ 

## **DEPOSIT REQUESTED** 

_To lock in your appointment, here's a quick deposit link: [link]. Once that's through, you're on the schedule._ 

## **APPOINTMENT REQUESTED** 

_I've got you down as requesting [day/window] — I'll confirm the exact time shortly._ 

Page 24 of 35 

AI Automation & Website Feature Blueprint 

## **APPOINTMENT CONFIRMED** 

_You're all set for [date/time] at [location]. I'll text the day before as a reminder._ 

## **REMINDER, 24 HOURS BEFORE** 

_Just a reminder — I'll be out tomorrow around [time] for your [service]. Let me know if anything's changed._ 

## **PARKING SURFACE REMINDER** 

_One quick ask before I head out: if you can have the vehicle parked on a flat, stable surface, that helps me get started right away._ 

## **WEATHER DELAY** 

_Looks like weather's going to make tomorrow unsafe to work outside. Can we shift to [alternative day]? I'll keep an eye on the forecast and follow up._ 

## **PARTS DELAY** 

_The part I need isn't in yet — looks like [timeframe]. I'll reach back out as soon as it's in hand to get you rescheduled._ 

## **JOB COMPLETED** 

_All done! [Brief summary of what was done]. Let me know if you notice anything you'd like me to take a look at._ 

## **PAYMENT REMINDER** 

_Just a friendly reminder that payment for [service] on [date] is still open — here's the link whenever works for you: [link]._ 

## **THANK YOU** 

_Thanks again for trusting me with your vehicle — it means a lot, especially this early on. Let me know if you need anything else._ 

## **REVIEW REQUEST** 

_If you've got a minute, a quick review would really help a small local business like mine: [link]. No pressure either way — thanks for being a customer._ 

## **MAINTENANCE REMINDER** 

_It's been about [X months] since your last [service] — just a friendly nudge in case it's time to get that looked at again._ 

## **Tone Notes** 

- Keep messages short — these are texts, not emails, even when sent by email. 

- Use the customer's name where the tool supports it, but don't over-personalize to the point it feels automated trying to sound human. 

- Avoid corporate phrases (“We value your business,” “Your satisfaction is our priority”) — they read as insincere coming from a one-person operation, even when the sentiment is genuine. 

Page 25 of 35 

AI Automation & Website Feature Blueprint 

- Every message that involves a price or commitment should still carry the spirit of “pending final review” somewhere in the conversation, even if not in every single message. 

## **14. Internal Admin Summary** 

This is what should land in front of you the moment a customer submits a request — everything you need to make a decision in one screen, with nothing buried. 

## **[ INTERNAL ]** 

## **What It Should Include** 

- Customer info (name, phone, email) 

- Vehicle info (year, make, model, engine, VIN, mileage) 

- Service requested 

- Symptoms and description 

- Safety concerns, flagged at the top if any exist 

- Photos and videos, viewable inline 

- Location, with matched travel zone 

- Estimated travel fee 

- Suggested pricing range 

- Parts needed, if identifiable 

- Deposit recommendation 

- Risk flags (Section 15) 

- Any questions still needed before you can quote confidently 

- A recommended next step, generated by the system but always overridable 

- Accept / Revise / Decline buttons or equivalent quick actions 

## **Example Internal Summary** 

|**Field**|**Value**|
|---|---|
|Customer|Sarah M. — (501) 555-0142 — sarah.m@email.com|
|Vehicle|2014 Honda Civic, 1.8L, 142,000 mi|
|Service Requested|Brakes — front, grinding noise|
|Symptoms|Grinding when braking, started about a week ago, stll safe to drive slowly|
|Safety Flags|None — customer confrmed vehicle is currently safe to drive|
|Photos|2 atached — front wheel, visible pad wear|
|Locaton|Searcy, AR — Core Zone|
|Travel Fee|$0 (Core Zone)|



Page 26 of 35 

AI Automation & Website Feature Blueprint 

|**Field**|**Value**|
|---|---|
|Suggested Range|$140–$190 (front pads & rotors, labor + parts, pending confrmaton)|
|Parts Needed|Front pads & rotors — not yet sourced|
|Deposit Recommendaton|Not required — below deposit threshold|
|Risk Flags|None|
|Questons Stll Needed|None — request is complete|
|Recommended Next Step<br>|Send estmate range and request preferred appointment window<br>|



Notice how little is missing here. A well-built intake form should make most requests look this complete — the rare incomplete one becomes the exception you have to chase down, not the norm. 

## **15. Risk Flag Automation** 

These are the specific conditions that should pause the automated flow and put a flag in front of you before anything moves forward. Think of this as the rulebook version of judgment you'd otherwise apply instinctively on a phone call — written down so the website can apply it too, consistently, every time. 

## **[ INTERNAL ]** 

## **Risk Flags** 

- Vehicle may need a lift 

- Advanced diagnosis requested 

- Transmission, internal engine, or AC repair request 

- Vehicle does not run 

- Unsafe location 

- Apartment or parking lot permission unclear 

- Severe rust 

- European vehicle 

- Diesel 

- Hybrid or electric vehicle 

- Electronic parking brake 

- Customer-supplied parts 

- No flat surface available 

- Same-day urgent request 

- Far distance for a low-value job 

- Flashing check engine light 

- Brake pedal unsafe (goes to floor, very soft) 

- Wheel bearing noise described as severe 

- Missing locking lug key, if the vehicle requires one 

Page 27 of 35 

AI Automation & Website Feature Blueprint 

- Vehicle recently worked on by someone else 

- Customer expects a guaranteed diagnosis 

## **How Flags Should Behave** 

A flag should never silently block a request — it should surface clearly in the internal summary (Section 14) with enough context that you can make a fast call. Some flags (severe rust, transmission requests) will usually mean a decline. Others (European vehicle, electronic parking brake) just mean a different price or a quick confirmation step, not an automatic no. The system's job is to make sure you see the flag; deciding what it means is still entirely yours. 

Multiple flags on one request aren't necessarily a bigger problem than one flag — a same-day request from a regular customer ten minutes away is a very different situation than a same-day request for a transmission issue forty-five minutes away, even though both technically trigger flags. 

## **16. Customer Education Automation** 

A surprising amount of friction in mobile repair work comes from customers not knowing why things work the way they do — why there's a trip fee, why a code isn't a diagnosis, why some jobs need a real shop. Answering these once, well, on the website saves you from answering them individually, over and over, in slightly different words each time. 

## **[ CUSTOMER-FACING ]** 

## **Educational Content Worth Writing** 

- How to know if your brakes need to be checked 

- What grinding brakes usually mean (and what they don't necessarily mean) 

- Why mobile service includes a trip fee 

- Why parts carry a markup, and what that markup actually covers 

- Why a final quote requires vehicle details, not just a phone description 

- Why some jobs require a shop with a lift 

- Why customer-supplied parts come with limits 

- Why a check engine code is a clue, not a diagnosis 

- How to prepare for a mobile repair appointment 

- What kind of photos actually help get a faster, more accurate quote 

## **Where This Content Lives** 

Most of this fits naturally as short FAQ entries (see the main Business & Website Bible, Section 8) or as brief explainer blurbs next to the relevant form field — a small “why we ask this” note under the partsmarkup mention, for example. It doesn't need its own dedicated blog or resource section to be effective; it just needs to exist somewhere a confused customer will actually see it before they call you with the question. 

Page 28 of 35 

AI Automation & Website Feature Blueprint 

## **17. Customer Self-Preparation Checklist** 

Sent automatically ahead of a confirmed appointment, this checklist prevents the single most common cause of a wasted trip: arriving to find the vehicle isn't actually ready to be worked on. 

## **[ CUSTOMER-FACING ]** 

## **The Checklist** 

- Park on a flat, stable surface 

- Leave enough room around the vehicle to work safely 

- Have your keys available 

- Remove valuables from the vehicle if you'd like 

- Make sure your locking lug key is available, if your vehicle has one 

- Make sure the vehicle is accessible (not blocked in, not behind a locked gate) 

- Confirm permission if the vehicle is at an apartment, workplace, church, or school 

- Keep pets and children away from the work area during the repair 

- Be available by phone in case a question comes up 

- Understand that the final quote may change once the vehicle is actually inspected 

## **Suggested Delivery** 

Send this as part of the appointment confirmation message, and again in the 24-hour reminder (Section 13), since people forget the first version by the time the appointment actually arrives. 

## **18. Review and Referral Automation** 

Word of mouth is already the engine of this business — this section just makes sure it doesn't depend entirely on you remembering to ask. 

## **[ PHASE 6 ]** 

## **The Follow-Up Sequence** 

45. A thank-you text goes out shortly after the job is complete. 

46. A review request link follows a few days later, once the dust has settled and the work has had a chance to prove itself. 

47. A referral discount offer can be included in that same message or a short follow-up — something simple, like a discount on the customer's next visit for each referral that books a job. 

48. A maintenance reminder goes out automatically 3–6 months later, depending on the service (an oil change reminder sooner, a brake check reminder later). 

49. A simple “Need anything else?” message can be folded into the maintenance reminder rather than sent separately, to avoid over-texting. 

Page 29 of 35 

AI Automation & Website Feature Blueprint 

## **Service-Specific Follow-Up Timing** 

|**Service**|**Suggested Follow-Up Window**|
|---|---|
|Oil change|3–4 months later|
|Brakes|6 months later, or sooner if pads were already showing wear|
|Tune-up|6 months later|
|General maintenance visit|3–6 months later, framed as a casual check-in|



## **Keeping This From Feeling Like Spam** 

A small, relationship-driven customer base in Searcy and Beebe will notice if these messages start feeling automated and impersonal. Keep the volume low — a handful of well-timed messages per customer per year, not a drip campaign — and keep the tone consistent with everything else on the site. 

## **19. Privacy and Safety** 

None of this requires enterprise-grade security infrastructure, but it does require basic discipline about what's collected, where it's stored, and who can see it. 

## **[ INTERNAL ]** 

## **What's Being Collected** 

- Customer contact info (name, phone, email) 

- Vehicle info (year, make, model, mileage, etc.) 

- VIN, where provided 

- Service address 

- Photos and video 

- Payment info, handled entirely through a secure third-party provider (Section 11) — you should never store raw card numbers yourself 

## **How to Handle It** 

- **Don't expose private info.** Customer details shouldn't be visible to other customers, indexed by search engines, or left in a publicly accessible spreadsheet link. 

- **Use secure forms and payment tools.** Reputable form builders and payment processors (Stripe, Square, and most mainstream website builders) already handle the encryption and compliance work — don't try to build this from scratch. 

- **Keep admin access limited.** If anyone besides you and Kelsea ever has access to the backend, make sure it's only what they actually need. 

This is a small, trust-based local business — the standard here isn't bank-grade security, it's basic, reasonable care that matches the trust customers are placing in you when they hand over their contact info, their vehicle's VIN, and their address. 

Page 30 of 35 

AI Automation & Website Feature Blueprint 

## **20. Recommended Tools / Integrations** 

These are categories of tool, not a mandate to use one specific platform. Kelsea should pick whatever she's comfortable building in within each category — the blueprint works the same regardless of which specific product fills each role. 

## **[ REFERENCE ]** 

## **Tool Categories** 

- **Website builder with forms.** Whatever platform hosts the site needs solid native form support, or an easy integration with a forms tool — this is where the intake form (Section 4) lives. 

- **Database (Airtable, Google Sheets, or Supabase).** Stores customer records, job history, and the pricing lookup tables behind the calculator (Section 8). Airtable or Google Sheets is plenty at this scale; Supabase is the option to grow into later if the business outgrows a spreadsheet-style database. 

- **Automation glue (Zapier or Make).** Connects the form, the database, and the messaging tool together without custom code — “when a form is submitted, add a row and send a text” is a typical Zapier/Make recipe. 

- **Scheduling (Calendly, TidyCal, or Google Calendar).** Handles the appointment-window logic from Section 10. Calendly and TidyCal are built for exactly this kind of “request a time” flow; Google Calendar with some added automation also works fine. 

- **Payment (Stripe or Square).** Handles deposits, final payment, and receipts (Section 11). 

- **Distance/zone calculation (Google Maps API, or a manual dropdown).** A manual zone dropdown is the right Phase 1 choice (Section 9); Google Maps API is the eventual upgrade. 

- **Email/SMS automation.** Sends the message templates from Section 13 — often bundled into whichever automation tool or form platform is already in use, rather than a separate standalone product. 

- **AI chatbot or form assistant.** Powers the symptom helper (Section 6) and the service-specific question logic (Section 5) once you're ready for Phase 5. 

- **Admin dashboard.** Can be as simple as a well-organized Airtable or Google Sheets view — it doesn't need to be custom software to do its job well. 

- **CRM / light customer tracking.** For repeat customers and multi-car households (see Section 24) — at this scale, this can just be a more structured version of the same database used everywhere else, not a separate purchase. 

## **How to Choose Without Overthinking It** 

Pick tools that talk to each other easily (most mainstream form, automation, scheduling, and payment tools do) and that Kelsea is willing to actually learn. The specific brand matters far less than building Phase 1 (Section 2) well and actually using it. 

Page 31 of 35 

AI Automation & Website Feature Blueprint 

## **21. Customer-Facing Disclaimer Language** 

These should appear near the relevant form fields and results, not buried in a single dense terms page nobody reads. Short, placed where it matters, in plain language. 

## **[ CUSTOMER-FACING ]** 

## **Rough Estimates** 

_“This is a starting estimate based on what you've told us. The final price depends on your vehicle's specific condition, parts, and access — we'll confirm everything before any work begins.”_ 

## **Final Quote Confirmation** 

_“No quote is final until we've reviewed your vehicle's details and confirmed it with you directly. Submitting this form is a request, not a booking.”_ 

## **AI Symptom Helper Limitation** 

_“Our symptom helper can point you toward possible causes, but it can't diagnose your vehicle. Think of it as a starting point for the conversation, not a final answer.”_ 

## **Diagnostics Limitation** 

_“A check engine code points us toward a likely cause — it isn't a guaranteed diagnosis. We'll always tell you honestly what we can and can't determine without further investigation.”_ 

## **Parts Availability** 

_“Parts pricing shown is an estimate. We'll confirm exact availability and pricing before purchasing anything on your behalf.”_ 

## **Travel Fees** 

_“Travel fees are based on your service area and may vary by exact location. We'll confirm the final fee before your appointment is locked in.”_ 

## **Safety / Location Requirements** 

_“We need a flat, stable surface and safe access to your vehicle to do this work. If your location doesn't meet these requirements, we may need to reschedule or suggest an alternative.”_ 

## **Deposit / Payment Terms** 

_“A deposit may be required to confirm your appointment. Deposits are applied toward your final total; our cancellation and refund policy is available [link] before you pay.”_ 

Page 32 of 35 

AI Automation & Website Feature Blueprint 

## **Appointment Confirmation** 

_“Your appointment isn't final until you receive a confirmation message from us. A submitted request or selected time window is a preference, not a guaranteed booking.”_ 

## **22. What Not to Automate Yet** 

This list matters as much as everything else in this document. Automation should never quietly take over a decision that genuinely needs your judgment — these are the lines that shouldn't move, regardless of how good the rest of the system gets. 

## **[ INTERNAL ]** 

## **Keep These Manual** 

- **Final quote approval.** The system can calculate a range. You decide the actual number that goes out. 

- **Final appointment confirmation for complex jobs.** Simple, routine jobs can move faster through the system over time; anything with real scope uncertainty should always get a human look before it's locked in. 

- **Parts purchase.** Never let an automated workflow actually spend money on a part without your direct confirmation. 

- **Diagnostics claims.** No automated message should ever assert a diagnosis, even an obviousseeming one. 

- **Safety decisions.** The system can flag a concern. Whether to proceed, decline, or refer out is always your call. 

- **Out-of-scope jobs.** Automation can route a request away from your form. It should never be the one deciding the edge cases — those should default to your review, not a quiet auto-decline. 

- **Refund decisions.** Keep these manual until you have enough experience to write rules you actually trust to run on their own. 

- **Warranty decisions.** Same logic — these involve judgment about a specific situation that a rulebased system isn't well-suited to make alone. 

## **The Underlying Principle** 

Automate the gathering, organizing, and routing of information. Keep the actual decisions — what to charge, what to take, what to promise — with a person, for as long as this remains a one-person operation. That's not a limitation of the technology; it's the right design for a business where your name and your judgment are the actual product. 

## **23. MVP Version** 

If Kelsea builds nothing else from this entire document except what's listed here, the phone will already ring noticeably less. This is deliberately small — small enough to actually finish, which matters more than being comprehensive. 

Page 33 of 35 

AI Automation & Website Feature Blueprint 

## **[ BUILD THIS FIRST ]** 

## **What the MVP Includes** 

- Smart quote form (the core fields from Section 4, not the full optional set) 

- City/location field 

- Service selection 

- Vehicle details (year, make, model, mileage, runs/drives) 

- Photo upload 

- Preferred time windows 

- Automated confirmation message (“Got it, I'll be in touch shortly”) 

- Internal summary sent to you (a simpler version of Section 14, even just a clean email) 

- Manual quote approval (you, by text or email, no automation needed yet) 

- A deposit link sent manually after you've approved a quote 

## **What to Deliberately Leave Out, For Now** 

- Service-specific conditional questions (Section 5) — the general description field is good enough at first 

- The rough quote calculator (Section 7) — you can give a verbal range manually until you have enough data to trust an automated one 

- The AI symptom helper (Section 6) — this needs real customer data and the screening logic in place first 

- Automated scheduling (Section 10) — “I'll text you to confirm a time” is completely fine at this stage 

- Parts workflow automation (Section 12) — manual lookup is the right approach until volume justifies more 

- Follow-up and review automation (Section 18) — a personal thank-you text works fine for the first several months 

## **Why This Order** 

The MVP is built entirely around eliminating the most repetitive phone call: “what's wrong with your car, where are you, and what kind of car is it.” Everything else in this blueprint is genuinely useful, but none of it matters if that first form doesn't exist and doesn't work reliably. Build this, use it for real jobs for a month or two, and let what you learn from actual customers shape which Phase 2+ feature is worth building next. 

## **A Realistic Build Estimate** 

A form like this, built on a typical website builder with native form support (or a simple form tool plugged into one), is a reasonable weekend-to-week project for someone comfortable with the platform — not a multi-month engineering effort. If it's taking much longer than that, it's worth checking whether the scope has quietly grown beyond what's listed above. 

Page 34 of 35 

AI Automation & Website Feature Blueprint 

## **24. Dream Version** 

This is the eventual destination, not a near-term goal. It's useful to know what you're building toward so each phase moves in a coherent direction, but treat everything here as aspirational until the business has the volume and the data to justify it. 

## **[ FUTURE VISION ]** 

## **The Full Picture** 

- AI service assistant — the symptom helper (Section 6), matured with real conversation data 

- Smart quote calculator — fully automated ranges (Section 7–8), tuned against real job outcomes rather than estimates 

- Parts estimate workflow — streamlined sourcing links or, eventually, real API-based lookup (Section 12) 

- Travel fee automation — real drive-time calculation via Google Maps API (Section 9), not a static zone guess 

- Scheduling with buffers — fully automated booking within rules you trust (Section 10), graduating from “request” to “book” for routine jobs 

- Deposit and payment automation — running smoothly enough that money is rarely a manual step (Section 11) 

- A customer portal — where a returning customer can see their service history, current quote status, and upcoming appointment without texting you to ask 

- Maintenance reminders — fully automated and genuinely useful, not just a marketing touchpoint (Section 18) 

- Review automation — a steady, low-friction stream of reviews building social proof over time 

- An internal dashboard — a real at-a-glance view of upcoming jobs, pending quotes, and revenue, replacing the spreadsheet-style admin view from earlier phases 

- Repeat customer history — a genuine record of what's been done to which vehicle, informing faster, more accurate quotes on return visits 

- Multi-car family accounts — letting a household manage several vehicles under one profile 

- Fleet, church, and student service days — a structured way to schedule and quote a batch of vehicles at one location in one trip, building on the bundling logic in Section 9 of the main Business & Website Bible 

## **The Honest Caveat** 

Most of this dream version depends on something Phase 1 through 6 can't manufacture: real job history, real customer behavior, and real data about what actually works in Beebe and Searcy specifically. Building toward this vision too early — before that data exists — risks building the wrong version of all of it. Let the early phases teach you what this business actually needs before investing heavily here. 

Page 35 of 35 

