---
title: Prospeo's checkout asked me for a company I don't have
date: 2026-12-16
summary: I gave up on paying for Prospeo because a hidden required field blocked the pay button. Two people I tested made up a company name on the current form. Neither needed one on my redesign.
kicker: A self-initiated checkout redesign
tags: Prospeo, Research
image: ../assets/images/prospeo-company-name-02-live-form.jpg
imageAlt: Photo of Prospeo's live billing form with the Company name field empty and a red "Please enter your billing details" message. Email, street number and postal code are covered.
thumbnail: ../assets/images/prospeo-company-name-03-saved-details.png
---

<p class="disclaimer">This is self-initiated work for my portfolio. I am not affiliated with Prospeo and had no access to their data. The "before" and "after" screens are my rebuilds from screenshots of the live checkout, with placeholder personal data.</p>

## I tried to pay, and I left

I had moved from the Free plan (100 credits) to Starter (2,000 credits a month, $49). My card and address were filled in. The pay button stayed grey. A red "Please enter your billing details" had been on screen since the start, before I'd done anything wrong, so it told me nothing. I closed the tab.

I only went back because the friend who referred me told me to finish. This time I clicked through fields until I found the cause: an empty "Company name". Tax ID was marked "(optional)". Company name wasn't marked at all, but it blocked payment.

I'm not buying for a company. I typed my own name into the field and paid.

![The live billing form: Company name empty and not marked as required, and a red instruction before anything is wrong](../assets/images/prospeo-company-name-02-live-form.jpg "The live form, photographed. Email, street number and postal code are covered.")

My account now lists my own name as my company. The address was also saved wrong, with the city and state twice. I had typed the full address into the first line, because Address came before City, State and Country.

![My saved billing details on Prospeo: my own name as the company, and the city and state twice in the address](../assets/images/prospeo-company-name-03-saved-details.png "What the form saved. Email, card digits, street number and ZIP are covered.")

Without my friend I would have bought from someone else, and Prospeo would never have known. To them I'd have looked like a lead who changed their mind.

## Is it just me?

One person's story is a hunch. So I rebuilt the form as it is today and a redesign, and had two people use both. They each bought a plan "for themselves" (no company) and "for the company they work for", once on each version.

This is a pilot, so I'm reporting counts, not percentages.

**Buying for yourself, current form:** both people typed a company name to get past the field. One typed her surname. I asked why: "Because no company name was provided for me, unlike the others." The other typed someone's first name and said, "Cause she's important to me." Neither had a company, and the form never said one was needed.

**Buying for yourself, redesign:** neither needed one. The redesign asks "Buying as: an individual or a company" first, and individuals never see Company name.

Two people isn't proof. But it's the same thing that happened to me, and it happened to both testers.

## What didn't work

The redesign did not fix the duplicated address. In my test, the saved address repeated the city or state on both versions, for every record. I haven't worked out whether the autocomplete or my check is at fault, and I won't claim that fix until I have.

Speed was also unclear. Whichever version each person used first was the slower one, so two people can't separate the redesign from learning the task.

## What I'd do about it

![Before: the current checkout, rebuilt from screenshots of the live page](../assets/images/prospeo-company-name-04-before.png "Before. Rebuilt from screenshots of the live checkout, with placeholder personal data.")

![After: a checkout that explains itself](../assets/images/prospeo-company-name-05-after.png "After. Same information, reordered so it can't be filled in wrong.")

I wouldn't make Company name optional and stop there. Companies still need to give a name and Tax ID, so I'd ask who is buying first, and show those fields only to company buyers. I'd also make the pay button name what's missing, like "Fix 1 field to continue: ZIP code", instead of going grey.

Prospeo would know better than I do how many people stop at this field. The number to watch is how many open checkout and pay, along with how many leave and come back.
