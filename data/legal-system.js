/* The Legal System (Paper 1): Civil Courts & ADR, Criminal Courts & Lay People, Legal Personnel & the Judiciary, Access to Justice.
   One object per case, ordered by sub-topic. Format and writing rules: SCHEMA.md. */
window.TC_CASES = window.TC_CASES || [];
window.TC_CASES.push(
  {
    id: "halsey-v-milton-keynes-general-nhs-trust-2004", name: "Halsey v Milton Keynes General NHS Trust", cite: "[2004] EWCA Civ 576", year: 2004, court: "CA",
    area: "legal-system", topic: "ls-civil", sub: "ls-adr", key: true,
    tags: ["ADR", "Costs", "Mediation"],
    gist: "A family loses a claim after a hospital refuses mediation, and the winners are denied some costs because they did not try to settle.",
    principle: "Courts cannot force parties into mediation, but an unreasonable refusal to try ADR can be penalised in costs.",
    facts: "The claimant lost a clinical negligence claim after the hospital refused mediation. The question was whether the winning party should still get its costs given its refusal.",
    held: "The Court of Appeal said compelling ADR could breach Article 6. A party who unreasonably refuses ADR can lose costs, and Dyson LJ set out factors such as the nature of the dispute, merits, other settlement attempts, cost and delay.",
    significance: "The key case on ADR and costs. The principle that courts cannot order ADR was later qualified in Churchill v Merthyr Tydfil CBC (2023).",
    links: ["churchill-v-merthyr-tydfil-cbc-2023"]
  },
  {
    id: "dunnett-v-railtrack-plc-2002", name: "Dunnett v Railtrack plc", cite: "[2002] EWCA Civ 303", year: 2002, court: "CA",
    area: "legal-system", topic: "ls-civil", sub: "ls-adr", key: false,
    tags: ["ADR", "Costs", "Mediation"],
    gist: "A woman loses an appeal over horses killed on a railway line, but the company that beat her had refused the court's suggestion to try mediation.",
    principle: "A party who unreasonably refuses to try ADR after the court has encouraged it can be penalised in costs, even if that party wins.",
    facts: "Mrs Dunnett's horses strayed onto a railway line and were killed. She sued Railtrack and lost, then appealed. The Court of Appeal strongly encouraged the parties to try mediation or another form of ADR. Railtrack refused.",
    held: "Mrs Dunnett lost her appeal, but the Court of Appeal refused Railtrack its costs because it had turned down ADR after the court's encouragement. Lawyers must now consider seriously whether ADR could settle the dispute.",
    significance: "The first major case where a winning party lost its costs for refusing ADR. It was developed in Halsey (no forced mediation, but an unreasonable refusal can cost you), PGF II (silence is unreasonable) and Churchill (courts may order ADR).",
    links: ["halsey-v-milton-keynes-general-nhs-trust-2004", "pgf-ii-sa-v-omfs-company-1-ltd-2013", "churchill-v-merthyr-tydfil-cbc-2023"]
  },
  {
    id: "pgf-ii-sa-v-omfs-company-1-ltd-2013", name: "PGF II SA v OMFS Company 1 Ltd", cite: "[2013] EWCA Civ 1288", year: 2013, court: "CA",
    area: "legal-system", topic: "ls-civil", sub: "ls-adr", key: false,
    tags: ["ADR", "Costs", "Mediation"],
    gist: "A company invites its opponent to mediate a dispute over leased property and receives no reply at all.",
    principle: "Ignoring a reasonable invitation to try ADR is, as a general rule, unreasonable conduct that can lead to a costs penalty, whatever the merits of the case.",
    facts: "PGF II SA brought a claim connected with a lease and invited OMFS to try mediation. OMFS did not respond to the invitation. The dispute went to court, and the question was what effect the silence should have on costs.",
    held: "The Court of Appeal held that silence in the face of a reasonable invitation to mediate is itself unreasonable. It did not matter that OMFS might have won, or that mediation might have failed. OMFS could be penalised in costs.",
    significance: "Goes further than Halsey. A party need not agree to mediate, but it must engage with the offer and give reasons if it refuses. Part of the line of cases that led to Churchill v Merthyr Tydfil in 2023.",
    links: ["halsey-v-milton-keynes-general-nhs-trust-2004", "dunnett-v-railtrack-plc-2002", "churchill-v-merthyr-tydfil-cbc-2023"]
  },
  {
    id: "churchill-v-merthyr-tydfil-cbc-2023", name: "Churchill v Merthyr Tydfil CBC", cite: "[2023] EWCA Civ 1416", year: 2023, court: "CA",
    area: "legal-system", topic: "ls-civil", sub: "ls-adr", key: false,
    tags: ["ADR", "Overruled", "Post-Halsey"],
    gist: "A neighbour sues a council over Japanese knotweed and the council refuses to join any form of ADR before trial.",
    principle: "The court can stay proceedings or order the parties to engage in non-court-based dispute resolution if proportionate.",
    facts: "Mr Churchill claimed in nuisance over Japanese knotweed spreading from council land. The council argued he should first use its complaints procedure. The question was whether a court could order or require ADR.",
    held: "The Court of Appeal held that Halsey did not bind it on this point. A court may order or stay the case for ADR, so long as that does not impair the right of access to the court and is proportionate.",
    significance: "A major shift away from Halsey. Cited in evaluations of ADR and in the Civil Procedure Rules amendments that followed.",
    links: ["halsey-v-milton-keynes-general-nhs-trust-2004"]
  },
  {
    id: "mitchell-v-news-group-newspapers-ltd-2013", name: "Mitchell v News Group Newspapers Ltd", cite: "[2013] EWCA Civ 1537", year: 2013, court: "CA",
    area: "legal-system", topic: "ls-civil", sub: "ls-civil-procedure", key: true,
    tags: ["Civil Procedure Rules", "Relief from sanctions", "Jackson reforms", "Compliance"],
    gist: "A claimant's solicitors miss a court deadline by a short but real margin, and the claimant asks the court to excuse the failure so the claim can carry on.",
    principle: "Court rules and deadlines must be complied with, and relief from a sanction for a breach will rarely be granted.",
    facts: "In a claim against a newspaper publisher, the claimant's solicitors missed a court deadline. The defendant said the breach triggered a sanction. The claimant applied for relief from the sanction.",
    held: "The Court of Appeal held that the rules must be enforced firmly after the Jackson civil costs reforms. Relief from sanctions should be given only in rare circumstances, and a short delay did not justify excusing the breach. The Court's approach made it much harder for parties to escape sanctions for non-compliance.",
    significance: "Key case on CPR 3.9 and the enforcement of case management. It was criticised for making justice harsh, and it was modified by Denton v TH White (2014), which introduced a more flexible three-stage test. Students should use Mitchell and Denton together when discussing access to justice and efficiency.",
    links: ["denton-v-th-white-2014"]
  },
  {
    id: "denton-v-th-white-2014", name: "Denton v TH White Ltd", cite: "[2014] EWCA Civ 906", year: 2014, court: "CA",
    area: "legal-system", topic: "ls-civil", sub: "ls-civil-procedure", key: true,
    tags: ["Relief from sanctions", "Three-stage test", "Modifies Mitchell"],
    gist: "Three separate civil cases are heard together, in each of which a party missed a court deadline and asked the court to excuse the breach and let the case continue.",
    principle: "Courts should decide applications for relief from sanctions using a three-stage test: assess the seriousness of the breach, consider why it happened, then weigh all the circumstances.",
    facts: "Three appeals were heard together, and in each a party had failed to comply with a rule, order or deadline. Each asked for relief from the sanction. The Court of Appeal had to decide how to apply the approach in Mitchell v News Group Newspapers (2013) to these cases, and whether the courts had been too strict.",
    held: "The Court of Appeal held that the court should first assess how serious and significant the failure was, then consider why it happened, and then weigh all the circumstances. These include the need to enforce compliance with rules and the need for litigation to be efficient and proportionate. The Court modified the approach in Mitchell and allowed the appeals.",
    significance: "Central to CPR 3.9 and to the balance between efficient justice and access to justice. It is used in essays on whether the civil courts are too strict or too lenient. It refined rather than overruled Mitchell, so students should explain the change in approach rather than say the earlier case was overruled.",
    links: ["mitchell-v-news-group-newspapers-ltd-2013"]
  },
  {
    id: "bushells-case-1670", name: "Bushell's Case", cite: "(1670) Vaugh 135", year: 1670, court: "Hist",
    area: "legal-system", topic: "ls-criminal", sub: "ls-juries", key: true,
    tags: ["Jury independence", "Quakers"],
    gist: "Jurors acquit two Quaker preachers against the judge's direction, and the judge fines and imprisons them until they pay.",
    principle: "Jurors cannot be punished for the verdict they reach. Jury independence is a cornerstone of the criminal trial.",
    facts: "William Penn and William Mead were tried for unlawful assembly. The jury refused to convict despite the judge's pressure. The judge fined the jurors and jailed those who would not pay. Edward Bushell sought a writ of habeas corpus.",
    held: "Chief Justice Vaughan ordered Bushell's release. Jurors decide facts using their own knowledge and conscience, so a judge cannot fine them for a verdict he dislikes.",
    significance: "The founding authority for jury independence. It is why a judge cannot direct a jury to convict and why jurors cannot be questioned about their deliberations. Often quoted in evaluations of juries.",
    links: ["r-v-young-1995"]
  },
  {
    id: "r-v-ponting-1985", name: "R v Ponting", cite: "", year: 1985, court: "CCt",
    area: "legal-system", topic: "ls-criminal", sub: "ls-juries", key: true,
    tags: ["Jury", "Official Secrets Act 1911", "Public interest", "Jury independence"],
    gist: "A senior civil servant leaks government papers about a warship sunk during a war, and is charged under official secrets law, with a jury deciding the case.",
    principle: "A jury can acquit a defendant even where the judge's directions point towards guilt, so the jury acts as a check on the state.",
    facts: "Clive Ponting, a senior civil servant at the Ministry of Defence, leaked documents to an MP about the sinking of the Argentine cruiser General Belgrano during the Falklands War. The documents suggested that ministers had misled Parliament. He was charged under section 2 of the Official Secrets Act 1911.",
    held: "The trial judge told the jury that the public interest was not a defence to the charge and that they had to convict if the disclosure was proven. The jury acquitted Ponting. The verdict is an example of a jury reaching its own view of justice, despite the judge's directions.",
    significance: "Used in essays on the role of juries as a check on government and on the limits of judicial direction. The Official Secrets Act 1989 replaced section 2 of the 1911 Act, partly because the old law was criticised as too broad. Students should check the exact directions given before citing them in detail.",
    links: ["r-v-gough-1993"]
  },
  {
    id: "r-v-mirza-2004", name: "R v Mirza; R v Connor and Rollock", cite: "[2004] UKHL 2", year: 2004, court: "HL",
    area: "legal-system", topic: "ls-criminal", sub: "ls-juries", key: true,
    tags: ["Jury secrecy", "Contempt of court", "Article 6", "Race"],
    gist: "After a trial, a juror says that the jury treated a Pakistani defendant unfairly because of his race, but the law bans courts from looking into what happened in the jury room.",
    principle: "Section 8 of the Contempt of Court Act 1981 and the common law forbid the courts from investigating the deliberations of a jury, and this does not breach Article 6.",
    facts: "In Mirza's case a juror wrote to the judge after the trial to say that the jury had been prejudiced against the defendant, a Pakistani man. In Connor and Rollock, there were also complaints about how the jury had behaved in the jury room.",
    held: "By a majority the House of Lords held that the courts could not look into jury deliberations. The secrecy rule protected the jury system, and other safeguards, such as the judge's directions, meant that the trial was fair under Article 6.",
    significance: "The key case on jury secrecy. It was compared in R v Young (1995) and Attorney General v Dallas (2012) on the problems of juror misconduct.",
    links: ["r-v-young-1995", "attorney-general-v-dallas-2012"]
  },
  {
    id: "r-v-ford-1989", name: "R v Ford", cite: "[1989] QB 868", year: 1989, court: "CA",
    area: "legal-system", topic: "ls-criminal", sub: "ls-juries", key: false,
    tags: ["Jury selection", "Race", "Random selection"],
    gist: "A black defendant asks the trial judge to make sure that some members of his jury are black.",
    principle: "Jurors are chosen at random, and a judge has no power to select or discharge a jury in order to achieve a racial balance.",
    facts: "Ford was black and was to be tried at the Crown Court. He asked the judge to order that the jury should include some black members. The judge refused, Ford was convicted, and he appealed on the ground that the jury had not been selected fairly.",
    held: "The Court of Appeal dismissed the appeal. Juries are selected at random from the electoral register, and a judge cannot choose jurors by race. Random selection is the rule even if the jury ends up being all one race.",
    significance: "Often used when evaluating how representative juries are. Random selection is fair in principle, but may not reflect the defendant's community. Compare Mirza on racial prejudice inside the jury room and Sander v United Kingdom.",
    links: ["r-v-mirza-2004", "sander-v-united-kingdom-2000"]
  },
  {
    id: "r-v-gough-1993", name: "R v Gough", cite: "[1993] AC 646", year: 1993, court: "HL",
    area: "legal-system", topic: "ls-criminal", sub: "ls-juries", key: false,
    tags: ["Bias", "Juror", "Real danger"],
    gist: "After a trial, it emerges that one of the jurors lived near the defendant's brother, and the defendant says that this makes the verdict unsafe.",
    principle: "The court looks at the circumstances for itself, and asks whether there was a real danger of bias. Later cases changed this to a real possibility.",
    facts: "Gough was convicted of conspiracy to rob. Afterwards it emerged that one of the jurors lived near the defendant's brother. Gough said that the juror might have been biased and that his conviction should be quashed.",
    held: "The House of Lords held that there was no real danger of bias on the facts. It said that the same test applied to all decision-makers, and that the court should decide for itself on the evidence, without reference to what the public might suspect.",
    significance: "Set out a test for bias, using a real danger of bias, that was later reframed by Porter v Magill. It is also important for jury impartiality.",
    links: ["porter-v-magill-2001", "r-v-mirza-2004"]
  },
  {
    id: "r-v-young-1995", name: "R v Young", cite: "[1995] QB 324", year: 1995, court: "CA",
    area: "legal-system", topic: "ls-criminal", sub: "ls-juries", key: false,
    tags: ["Jury misconduct", "Contempt of Court Act 1981"],
    gist: "Jurors in a murder trial stay overnight at a hotel and use a ouija board to ask the dead victims who killed them.",
    principle: "A conviction can be quashed where jury misconduct outside the jury room risks an unfair trial.",
    facts: "During a murder trial the jury stayed at a hotel. Some jurors held a séance with a ouija board to contact the victims. A juror later told the defence solicitor about it.",
    held: "The Court of Appeal quashed the conviction and ordered a retrial. It could investigate what happened because the conduct occurred outside the jury room, so the secrecy rule in s8 Contempt of Court Act 1981 did not block it.",
    significance: "Shows the limit of jury secrecy and why jurors are told not to discuss the case outside deliberations. Used in evaluating juries for their unaccountable decision-making.",
    links: ["attorney-general-v-dallas-2012", "bushells-case-1670"]
  },
  {
    id: "sander-v-united-kingdom-2000", name: "Sander v United Kingdom", cite: "(2000) 31 EHRR 44", year: 2000, court: "ECtHR",
    area: "legal-system", topic: "ls-criminal", sub: "ls-juries", key: false,
    tags: ["Article 6", "Race", "Impartiality"],
    gist: "A juror tells the judge that other jurors are making racist jokes about an Asian defendant, but the judge accepts general assurances and keeps the jury.",
    principle: "A defendant is entitled to an impartial tribunal. If there are signs of racial bias in a jury, the judge must act and cannot rely only on the jurors' own assurances.",
    facts: "Sander, a man of Asian origin, was on trial. During the trial a juror sent the judge a note saying that two other jurors had been making racist jokes and comments. The judge asked the jury to reflect, accepted their assurances and refused to discharge the jury.",
    held: "The European Court of Human Rights held that there was a breach of Article 6(1). The judge should have discharged the jury. Assurances from the jurors could not remove the objective doubt about whether the jury was impartial.",
    significance: "Links the jury to human rights law and the right to a fair trial. It was an important background to Mirza, where the House of Lords refused to allow evidence of what happened in the jury room, partly because of s8 of the Contempt of Court Act 1981.",
    links: ["r-v-mirza-2004", "r-v-ford-1989"]
  },
  {
    id: "r-v-twomey-2009", name: "R v Twomey", cite: "[2009] EWCA Crim 1035", year: 2009, court: "CA",
    area: "legal-system", topic: "ls-criminal", sub: "ls-juries", key: false,
    tags: ["Jury tampering", "Criminal Justice Act 2003"],
    gist: "Prosecutors fear that a jury in a serious criminal trial will be interfered with, and ask for the trial to be heard by a judge alone.",
    principle: "A trial can take place without a jury under s44 Criminal Justice Act 2003 where there is a real and present danger of jury tampering that cannot be dealt with by other measures.",
    facts: "The defendants faced a serious criminal trial. The prosecution applied under s44 of the Criminal Justice Act 2003 for a trial without a jury because of the risk of jury tampering, and the judge made the order.",
    held: "The Court of Appeal upheld the order. There was a real and present danger of jury tampering, and the protective measures that could be used with a jury, such as jury protection, would not be enough to prevent it. A judge-only trial was necessary in the interests of justice.",
    significance: "A rare departure from trial by jury and a key example of the exceptions to it. It shows that the right to a jury trial for serious offences is not absolute. Useful when evaluating the role of the jury.",
    links: ["r-v-mirza-2004"]
  },
  {
    id: "attorney-general-v-fraill-and-sewart-2011", name: "Attorney General v Fraill and Sewart", cite: "[2011] EWCA Crim 1570", year: 2011, court: "CA",
    area: "legal-system", topic: "ls-criminal", sub: "ls-juries", key: false,
    tags: ["Contempt of court", "Social media", "Jury integrity"],
    gist: "A juror contacts a defendant on Facebook while the jury is still considering verdicts on other charges in the same trial.",
    principle: "A juror who communicates with a defendant, or discusses the case outside the jury, commits contempt of court because it undermines the integrity of the trial.",
    facts: "Joanna Fraill was a juror in a trial with several defendants. While the jury was still considering some of its verdicts, she exchanged Facebook messages with Jamie Sewart, a defendant in the same trial, and the contact came to light.",
    held: "The Attorney General brought contempt proceedings and both were found in contempt. The court stressed that jurors must decide the case only on the evidence in court, and that sentences must deter others.",
    significance: "A leading example of the risk social media poses to the jury system. Later reforms made it a specific offence for a juror to research a case or share information about it (Juries Act 1974, as amended in 2015). Compare Attorney General v Dallas.",
    links: ["attorney-general-v-dallas-2012", "r-v-mirza-2004"]
  },
  {
    id: "attorney-general-v-dallas-2012", name: "Attorney General v Dallas", cite: "[2012] EWHC 156 (Admin)", year: 2012, court: "DC",
    area: "legal-system", topic: "ls-criminal", sub: "ls-juries", key: false,
    tags: ["Jury misconduct", "Internet research", "Contempt of court"],
    gist: "A juror looks up the defendant's past on the internet and tells fellow jurors what she found, despite being told to use only the trial evidence.",
    principle: "A juror who researches a case online and shares it with other jurors commits contempt of court.",
    facts: "Theodora Dallas, a juror in a GBH trial, found online that the defendant had previously been tried for a serious offence. She told other jurors. The jury was discharged and the Attorney General brought contempt proceedings.",
    held: "The Divisional Court found her in contempt. She had been warned not to research and deliberately disobeyed. She was sentenced to six months' imprisonment.",
    significance: "A leading example of the risk of the internet for juries. Section 20A Juries Act 1974 now makes research an offence. Used when evaluating the jury system.",
    links: ["r-v-young-1995"]
  },
  {
    id: "duport-steels-ltd-v-sirs-1980", name: "Duport Steels Ltd v Sirs", cite: "[1980] 1 WLR 142", year: 1980, court: "HL",
    area: "legal-system", topic: "ls-personnel", sub: "ls-independence", key: true,
    tags: ["Separation of powers", "Statutory interpretation", "Trade union"],
    gist: "During a national steel strike, a union tries to extend the dispute to private steel firms, and the firms ask the courts to stop it.",
    principle: "Judges must apply an Act of Parliament according to its words, even if they dislike the result. Making new law is for Parliament, not the courts.",
    facts: "In the 1980 steel strike the union tried to extend the strike to private steel firms. The firms argued that the union could not rely on the statutory protection for acts done in a trade dispute. The Court of Appeal read that protection narrowly.",
    held: "The House of Lords reversed. Lord Diplock said that Parliament makes the law and the judges interpret it, and that judges must respect this separation of powers. They cannot change the meaning of an Act because they think it is unwise.",
    significance: "A classic statement of the separation of powers and the limits of judicial law-making. It supports the literal approach to statutory interpretation and is often contrasted with the more creative approach of Lord Denning in the Court of Appeal.",
    links: ["r-evans-v-attorney-general-2015", "r-jackson-v-attorney-general-2005"]
  },
  {
    id: "ex-p-pinochet-ugarte-no-2-1999", name: "R v Bow Street Magistrate ex p Pinochet Ugarte (No 2)", cite: "[2000] 1 AC 119", year: 1999, court: "HL",
    area: "legal-system", topic: "ls-personnel", sub: "ls-independence", key: true,
    tags: ["Judicial bias", "Impartiality", "Amnesty International"],
    gist: "A court sets aside its own ruling because one of the judges was an unpaid director of a charity that took part in the case.",
    principle: "A judge with an interest in the outcome through a link with a party is automatically disqualified from sitting.",
    facts: "Lord Hoffmann sat in the first Pinochet appeal and was an unpaid director of Amnesty International Charity Ltd, which was linked to Amnesty International, a party to the case. Pinochet asked for the decision to be set aside.",
    held: "A newly constituted House of Lords set the first decision aside. A judge is automatically disqualified where he is in effect acting in his own cause, even without any actual bias.",
    significance: "A leading authority on judicial impartiality. Used to show how judicial independence is protected, alongside the test in Porter v Magill for apparent bias.",
    links: []
  },
  {
    id: "porter-v-magill-2001", name: "Porter v Magill", cite: "[2001] UKHL 67", year: 2001, court: "HL",
    area: "legal-system", topic: "ls-personnel", sub: "ls-independence", key: true,
    tags: ["Bias", "Fair-minded observer", "Public authority"],
    gist: "Westminster councillors say that the district auditor who found them guilty of misconduct in a \"homes for votes\" scandal was biased against them.",
    principle: "The test for apparent bias is whether a fair-minded and informed observer, having considered the facts, would conclude that there is a real possibility that the tribunal was biased.",
    facts: "The district auditor, Mr Magill, found Dame Shirley Porter and other Westminster councillors guilty of wilful misconduct for a policy of selling council homes in marginal wards to win votes. They argued that he was biased because he had made a statement before his final decision.",
    held: "The House of Lords held that he was not biased. A fair-minded and informed observer would not have thought there was a real possibility of bias, and the earlier statement did not show a closed mind.",
    significance: "The current test for apparent bias for judges and other decision-makers, which modified the earlier test of a real danger of bias.",
    links: ["ex-p-pinochet-ugarte-no-2-1999", "r-v-gough-1993"]
  },
  {
    id: "locabail-uk-ltd-v-bayfield-properties-ltd-2000", name: "Locabail (UK) Ltd v Bayfield Properties Ltd", cite: "[2000] QB 451", year: 1999, court: "CA",
    area: "legal-system", topic: "ls-personnel", sub: "ls-independence", key: false,
    tags: ["Judicial bias", "Apparent bias", "Real possibility test"],
    gist: "Several people argue that judges who decided their cases should have stood down because of their backgrounds, connections or earlier views.",
    principle: "A judge is automatically disqualified if he has a financial interest in the outcome. Otherwise the question is whether there is a real possibility of bias, and a judge's background alone is not enough.",
    facts: "The Court of Appeal heard several linked cases in which litigants complained that a judge or recorder should not have heard their case. The complaints included an alleged interest in the outcome and links between the judge and one side.",
    held: "The court said a judge must not sit if he has a direct financial interest in the case. In other cases the test is whether there is a real possibility of bias. A judge's race, religion, gender, politics, social background or earlier views will not usually be enough.",
    significance: "A leading case on when a judge must step aside. The test was refined in Porter v Magill in 2001 to ask whether a fair-minded and informed observer would conclude there was a real possibility of bias. Compare Pinochet (No 2).",
    links: ["ex-p-pinochet-ugarte-no-2-1999", "porter-v-magill-2001", "r-v-gough-1993"]
  },
  {
    id: "mcgonnell-v-united-kingdom-2000", name: "McGonnell v United Kingdom", cite: "", year: 2000, court: "ECtHR",
    area: "legal-system", topic: "ls-personnel", sub: "ls-independence", key: false,
    tags: ["Impartiality", "Article 6", "Bias", "Dual roles"],
    gist: "A planning appeal is heard by a judge who also presided over the island's legislature, which had approved the planning plan at the centre of the dispute.",
    principle: "A judge who has a close connection with the body whose decision is being reviewed may lack the impartiality required by Article 6, so that the right to a fair hearing is breached.",
    facts: "Mr McGonnell wanted to build on land in Guernsey. The planning decision had to follow a development plan approved by the States of Guernsey, the island's legislature. The Bailiff, who presided over the States and also sat as a judge in the Royal Court, took part in hearing the appeal against the planning decision.",
    held: "The European Court of Human Rights held that Article 6(1) was breached. The Bailiff's dual role meant that the court hearing the appeal was not independent and impartial, given his involvement in the States, which had approved the plan. The Court was concerned with the appearance as well as the reality of bias.",
    significance: "Illustrates the requirement of judicial independence and impartiality and the difference between actual and apparent bias. Compare the domestic tests in Locabail (UK) Ltd v Bayfield Properties (2000) and Porter v Magill (2001), and the House of Lords' approach in Pinochet (No 2) where a judge's connection with a party led to the decision being set aside.",
    links: ["locabail-uk-ltd-v-bayfield-properties-ltd-2000", "porter-v-magill-2001", "ex-p-pinochet-ugarte-no-2-1999"]
  },
  {
    id: "r-evans-v-attorney-general-2015", name: "R (Evans) v Attorney General", cite: "[2015] UKSC 21", year: 2015, court: "UKSC",
    area: "legal-system", topic: "ls-personnel", sub: "ls-independence", key: false,
    tags: ["Separation of powers", "Rule of law", "Public authority"],
    gist: "A journalist wins a ruling that letters from the Prince of Wales to ministers must be disclosed, and a government minister then tries to override the ruling.",
    principle: "A member of the executive cannot override a final decision of a court or tribunal unless Parliament has clearly said so, as this would offend the rule of law.",
    facts: "Rob Evans, a journalist, asked to see letters sent by Prince Charles to government departments. The Upper Tribunal ordered disclosure. The Attorney General then issued a certificate under s53 of the Freedom of Information Act 2000, saying that the departments could refuse.",
    held: "By a majority, the Supreme Court held that the certificate was unlawful. Reading s53 so that a minister could overrule a court decision would go against the rule of law and the separation of powers, and Parliament had not clearly allowed it.",
    significance: "A strong example of the judiciary protecting its own decisions against the executive. Useful when discussing judicial independence, the rule of law and the separation of powers. Compare Fire Brigades Union and the Miller cases.",
    links: ["duport-steels-ltd-v-sirs-1980", "r-v-secretary-of-state-for-the-home-department-ex-p-fire-brigades-union-1995", "r-miller-v-the-prime-minister-cherry-v-advocate-general-for-scotland-2019"]
  },
  {
    id: "rondel-v-worsley-1967", name: "Rondel v Worsley", cite: "[1969] 1 AC 191", year: 1967, court: "HL",
    area: "legal-system", topic: "ls-personnel", sub: "ls-profession", key: false,
    tags: ["Barristers", "Advocates' immunity", "Overruled"],
    gist: "A convicted man sues his barrister for negligence in the way the case was presented at trial.",
    principle: "A barrister was immune from a negligence claim for work in court and for pre-trial work closely linked to it.",
    facts: "Rondel was convicted of causing grievous bodily harm and later sued his barrister, Worsley, for negligent conduct of the defence.",
    held: "The House of Lords held the claim could not succeed. Immunity was justified by the barrister's duty to the court, the cab-rank rule and the need to avoid relitigating cases.",
    significance: "Later overruled by Hall v Simons (2000), which ended advocates' immunity. Useful to show how precedent and public policy change.",
    links: ["hall-v-simons-2000"]
  },
  {
    id: "hall-v-simons-2000", name: "Hall v Simons", cite: "[2002] 1 AC 615", year: 2000, court: "HL",
    area: "legal-system", topic: "ls-personnel", sub: "ls-profession", key: false,
    tags: ["Barristers", "Advocates' immunity", "Overruled"],
    gist: "Clients sue their solicitors for negligence over conduct of litigation and argue that lawyers should not enjoy immunity.",
    principle: "Advocates no longer have immunity from negligence claims for conduct of a case in court.",
    facts: "Three sets of claimants alleged their solicitors had negligently handled earlier proceedings. The solicitors relied on advocates' immunity from Rondel v Worsley.",
    held: "A seven-judge House of Lords used the 1966 Practice Statement to depart from Rondel. The immunity was no longer justified in the public interest, so advocates can now be sued for negligence in their court work.",
    significance: "Example of the House of Lords overruling its own precedent for public policy reasons. Also relevant to evaluating the legal profession.",
    links: ["rondel-v-worsley-1967"]
  },
  {
    id: "r-public-law-project-v-lord-chancellor-2016", name: "R (Public Law Project) v Lord Chancellor", cite: "[2016] UKSC 39", year: 2016, court: "UKSC",
    area: "legal-system", topic: "ls-access", sub: "ls-funding", key: true,
    tags: ["Legal aid", "Ultra vires", "Delegated legislation"],
    gist: "A minister decides that only people who have lived lawfully in the UK for a year may receive civil legal aid, and a charity challenges the rule.",
    principle: "A minister cannot use delegated powers to make a change that goes against the purpose of the Act that gave the power. Such a rule is ultra vires.",
    facts: "The Lord Chancellor made an order adding a residence test to civil legal aid, so that only people lawfully resident in the UK, and who had been for at least 12 months, could receive it. The Public Law Project challenged the order.",
    held: "The Supreme Court held that the residence test was ultra vires. The Legal Aid, Sentencing and Punishment of Offenders Act 2012 was based on the importance of the case and the need for help, and did not allow the Lord Chancellor to add a test based on residence.",
    significance: "A modern example of the courts policing the limits of delegated powers, and of how the legal aid cuts were challenged. Useful for evaluating access to justice. Compare Witham and UNISON.",
    links: ["r-v-lord-chancellor-ex-p-witham-1997", "r-unison-v-lord-chancellor-2017", "r-gudanaviciene-v-director-of-legal-aid-casework-2014"]
  },
  {
    id: "r-gudanaviciene-v-director-of-legal-aid-casework-2014", name: "R (Gudanaviciene) v Director of Legal Aid Casework", cite: "[2014] EWCA Civ 1622", year: 2014, court: "CA",
    area: "legal-system", topic: "ls-access", sub: "ls-funding", key: false,
    tags: ["Legal aid", "LASPO 2012", "Exceptional case funding"],
    gist: "People refused legal aid for immigration cases challenge the official guidance on when funding may be given in exceptional cases.",
    principle: "Exceptional case funding must be given where refusing legal aid would breach a person's human rights, such as the right to a fair hearing under Article 6 or to family life under Article 8.",
    facts: "The Legal Aid, Sentencing and Punishment of Offenders Act 2012 took most immigration cases out of legal aid but allowed funding in exceptional cases. The claimants were refused funding under the Lord Chancellor's guidance and challenged the guidance.",
    held: "The Court of Appeal held that the guidance set the test too high and was wrong. Funding had to be given where it was needed to avoid a breach of Convention rights, taking account of the complexity of the case and the person's ability to represent himself.",
    significance: "Shows how the legal aid cuts were limited by human rights law. A useful point when evaluating legal aid and access to justice. See also the Public Law Project case in 2016.",
    links: ["r-public-law-project-v-lord-chancellor-2016", "r-v-lord-chancellor-ex-p-witham-1997"]
  },
  {
    id: "r-unison-v-lord-chancellor-2017", name: "R (UNISON) v Lord Chancellor", cite: "[2017] UKSC 51", year: 2017, court: "UKSC",
    area: "legal-system", topic: "ls-access", sub: "ls-barriers", key: true,
    tags: ["Access to justice", "Tribunal fees", "Rule of law"],
    gist: "A union challenges fees of up to £1,200 to bring an employment tribunal claim after claims fall by about 70 per cent.",
    principle: "Fees that make it practically impossible or excessively difficult to bring a claim unlawfully interfere with access to justice.",
    facts: "In 2013 the Lord Chancellor introduced fees for employment tribunal claims. The number of claims fell sharply. UNISON brought judicial review arguing the Fees Order was unlawful.",
    held: "The Supreme Court unanimously quashed the Fees Order. Access to the courts is a constitutional right, and fees that prevent people bringing claims also hinder the rule of law.",
    significance: "Major recent case on access to justice. The fees were refunded. Compare it with legal aid cuts in LASPO 2012 when evaluating access to justice.",
    links: []
  },
  {
    id: "r-v-lord-chancellor-ex-p-witham-1997", name: "R v Lord Chancellor, ex p Witham", cite: "[1998] QB 575", year: 1997, court: "DC",
    area: "legal-system", topic: "ls-access", sub: "ls-barriers", key: false,
    tags: ["Access to justice", "Court fees", "Delegated legislation"],
    gist: "A man on income support who cannot pay increased court fees challenges the order that took away the fee exemption for people on benefits.",
    principle: "Access to the courts is a constitutional right. It cannot be taken away by delegated legislation unless the Act clearly authorises it.",
    facts: "In 1996 the Lord Chancellor raised civil court fees and, by an order, removed the exemption for people on income support. Witham, who wanted to bring a claim but could not afford the fees, challenged the order.",
    held: "The Divisional Court held the order was unlawful. Access to the courts is a fundamental right, and the general power to set fees did not clearly allow the Lord Chancellor to make a rule that shut out people who could not afford to pay.",
    significance: "An early case treating access to justice as a constitutional right. It was developed in R (UNISON) v Lord Chancellor in 2017, where the Supreme Court struck down employment tribunal fees. Useful for evaluating barriers to justice.",
    links: ["r-unison-v-lord-chancellor-2017", "r-public-law-project-v-lord-chancellor-2016"]
  }
);
