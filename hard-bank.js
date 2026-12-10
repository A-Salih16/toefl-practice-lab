export const hardPassages = [
  {
    "id": "hard-proxy",
    "title": "Proxy Measures",
    "text": "Researchers often have to estimate phenomena that cannot be observed directly. A prox[y] can pro[vide] useful evi[dence], but i[ts] reliability dep[ends] on whet[her] the relation[ship] remains con[stant] across the condi[tions] being exam[ined]. For instance, the number of library visits might reflect demand for study space in winter. In summer, the same number could reflect a search for air conditioning. If the underlying reason for visiting changes, the indicator may still be measured precisely while revealing less about what the researcher hoped to estimate."
  },
  {
    "id": "hard-incentives",
    "title": "Changing Incentives",
    "text": "The outcome of a policy can depend on how people adapt after it is introduced. When institu[tions] evaluate perf[ormance] using a nar[row] measure, partic[ipants] may real[locate] their eff[ort] to acti[vities] that aff[ect] the meas[ure] most dir[ectly]. Imagine a help desk judged solely by the time required to close each request. Workers might close difficult cases quickly and ask customers to submit new requests if a problem persists. The reported efficiency would improve even if customers spend more time waiting for lasting solutions."
  },
  {
    "id": "hard-exposure",
    "title": "Uneven Exposure",
    "text": "Two neighborhoods with the same daily average air temperature can present very different conditions for pedestrians. Heat expos[ure] depends par[tly] on t[he] duration o[f] outdoor activ[ities] and o[n] whether sha[de] is avai[lable] where peo[ple] must w[ait]. An intersection used briefly by drivers may have less bearing on human exposure than a modestly warm bus stop crowded for long periods. A useful evaluation would distinguish the hottest locations from the places where the most time is spent in the heat."
  },
  {
    "id": "hard-replication",
    "title": "Replication and Context",
    "text": "A replication can help researchers discover which circumstances are necessary for an effect to occur. If a fin[ding] does n[ot] recur und[er] a slig[htly] different proc[edure], researchers sh[ould] examine whet[her] the altera[tion] changed a rele[vant] feature o[f] the task. For example, people may remember instructions better when they carry out each step than when they merely watch someone else. A failed replication that replaces action with observation could reveal a boundary of the original result. It would be harder to draw that conclusion if the new procedure changed several features at once."
  }
];

export const hardTasks = [
  {
    id:'hard-daily-life', section:'Reading', title:'Read in Daily Life', topic: 'Equipment Loan Rules', kind:'choice', seconds:90,
    prompt:'Read the notice and answer the questions.',
    passage:`West Campus Equipment Loans\n\nLoan renewals submitted by 4 p.m. are normally processed that day. Submitting a request does not extend a loan automatically. If another student has reserved the equipment, you must return it by the original deadline, even if the request is still pending.\n\nOn Thursday, the service desk will close at noon for inventory. Items usually due after noon that day may be placed in the secure return box by the original deadline. Cameras and other items marked “staff inspection required” cannot be placed in the box. Thursday loans of these items will be due at 10 a.m. on Friday, unless the borrower has arranged a handover before noon Thursday.\n\nLate fees for approved Thursday-to-Friday extensions will be corrected automatically. If a fee remains visible on Monday, contact the desk with your checkout confirmation.`,
    questions:[
      {text:'A camera was due Thursday at 3 p.m. No handover was arranged. When should it be returned?',options:['Before noon on Thursday', 'In the return box by 3 p.m. Thursday', 'By 10 a.m. Friday', 'Any time before the desk opens on Monday'],key:2,why:'The camera needs staff inspection, and no Thursday handover was arranged.'},
      {text:'When does a pending renewal leave the original deadline in effect?',options:['When the request was submitted before 4 p.m.', 'When another student has reserved the item', 'Only when a fee has appeared', 'Whenever the item requires inspection'],key:1,why:'The reservation blocks the renewal even if the renewal request has not been processed.'},
      {text:'What should a student do first about a fee for an approved extension that appears on Friday?',options:['Wait to see whether the system corrects it', 'Bring the item back for a second inspection', 'Ask the next borrower to cancel their reservation', 'Pay the fee and request a refund'],key:0,why:'The notice says to contact the desk only if the fee remains on Monday.'}
    ]
  },
  {
    id:'hard-academic-reading', section:'Reading', title:'Read an Academic Passage', topic: 'Transferable Experiments', kind:'choice', seconds:180,
    prompt:'Read the passage and answer the questions.',
    passage:`What Makes an Experiment Transferable?\n\nWhen researchers attempt to reproduce a result, they must decide which features of the initial experiment to preserve. Repeating the same procedure is useful for checking whether the outcome depended on chance or on a problem in the original measurement. Yet a successful repetition under nearly identical conditions provides only limited evidence about whether the effect will occur elsewhere.\n\nConsider a study that finds that students who receive a worked example complete a practice problem more quickly. A close replication could retain the same example, instructions, and time limit. A different study might change the topic while retaining the structure of the problem. If both versions show a benefit, that supports the idea that the structure of the example matters beyond that particular topic. If the second version shows no benefit, the difference could be informative, but only to the extent that the researchers can identify what changed.\n\nChanging several features simultaneously can make an effect look remarkably robust when it survives, while making its disappearance difficult to interpret. For instance, suppose a new study changes the topic, shortens the time limit, and replaces written instructions with spoken ones. An absent benefit could arise from any individual change, or from a combination. Even so, studies that change many conditions have a practical purpose. They test whether an intervention works in settings that resemble its intended use. A detailed explanation of the mechanism and a confident forecast about use in the field can require different designs.`,
    questions:[
      {text:'What limitation of a successful close replication does the author emphasize?',options:['It cannot detect inconsistencies in the original measurements.', 'It says little about what happens under substantially different conditions.', 'It is more likely than the original study to depend on chance.', 'It measures a different outcome from the one in the original experiment.'],key:1,why:'Paragraph one distinguishes repeating a result from extending it to other settings.'},
      {text:'Why does the author discuss retaining the problem structure but changing the topic?',options:['To show that problem structure can be deliberately isolated for investigation', 'To demonstrate that a new topic always eliminates the benefit', 'To justify changing three conditions at the same time', 'To explain why examples should match every detail of a problem'],key:0,why:'The design changes the topic while keeping the structure, which helps narrow the interpretation.'},
      {text:'The word “robust” is closest in meaning to',options:['detailed', 'unexpected', 'stable across changes', 'simple to measure'],key:2,why:'The result survives changes in the conditions under which it is tested.'},
      {text:'Which statement would the author most likely agree with?',options:['An experiment that changes many factors has little value under any circumstances.', 'An intervention that succeeds in the field has a fully understood mechanism.', 'A failed replication is informative only if it reproduces the original result first.', 'Designs useful for predicting practical success may leave the mechanism uncertain.'],key:3,why:'The final paragraph separates the ability to explain a mechanism from predicting performance in realistic settings.'},
      {text:'Which sentence best summarizes the passage?',options:['Results should always be tested using the original procedure before studies are published.', 'The value of preserving or changing conditions depends on what researchers want to learn from the replication.', 'Replication errors generally occur because researchers use unfamiliar topics.', 'Results that survive changes are likely to disappear in practical settings.'],key:1,why:'The passage explains how each design supports a different kind of conclusion.'}
    ]
  },
  {
    id:'hard-response', section:'Listening', title:'Listen and Choose a Response', topic: 'Covering a Session', kind:'choice', seconds:20,
    prompt:'Listen and select the most appropriate response.',
    script:'I take it you won’t need me to stay for the second session after all?',
    questions:[{text:'Choose the most appropriate response.',options:['Actually, could you cover the first fifteen minutes?','I couldn’t take it with me, either.','The first session was well attended.','We asked her to send the schedule again.'],key:0,why:'“I take it” introduces an assumption. The correct reply qualifies that assumption with a short request.'}]
  },
  {
    id:'hard-conversation', section:'Listening', title:'Listen to a Conversation', topic: 'An Accessible Poster', kind:'choice', seconds:50,
    prompt:'Listen to the conversation and answer the questions.',
    script:[
      'The poster office moved our printing slot to Thursday afternoon. That gives us time to finish the chart, doesn’t it?',
      'For the poster, yes. But the accessibility office needs the chart descriptions by Wednesday if they’re going in the digital program.',
      'I thought those descriptions were optional. Our chart has labels in large type.',
      'The captions help people reading the poster on a screen. They’ll need to know what the bars compare, even if they can’t see the labels.',
      'Right. The committee asked us to wait for one more week of enrollment figures, though. I don’t want to describe a chart that might still change.',
      'Could we describe the categories and the comparison now? We can leave the exact totals in the chart itself.',
      'That works, provided the trend doesn’t reverse. I’ll send you last week’s chart tonight so you can draft the description. Let’s check the updated figures together before either of us sends it in.'
    ],
    questions:[
      {text:'Why does printing on Thursday solve only part of the problem?',options:['The printer cannot produce accessible captions.', 'The team needs the poster before Wednesday evening.', 'An accompanying description has an earlier deadline.', 'The committee asked the team to change printing offices.'],key:2,why:'The digital program’s accessibility descriptions are due on Wednesday.'},
      {text:'What does the second speaker suggest leaving out of the description?',options:['The comparisons between categories', 'The exact totals', 'The references to the chart', 'The chart’s general trend'],key:1,why:'The totals can remain in the chart while the description explains the categories and comparison.'},
      {text:'What does the first speaker imply about submitting the description?',options:['The draft is ready to be submitted tonight.', 'The accessibility office will change the deadline.', 'It can be sent even if the chart’s overall trend changes.', 'The team should compare it with the latest chart first.'],key:3,why:'The speaker conditions the plan on the trend and explicitly requests a joint check before submission.'}
    ]
  },
  {
    id:'hard-announcement', section:'Listening', title:'Listen to an Announcement', topic: 'Archive Orientation', kind:'choice', seconds:45,
    prompt:'Listen to the announcement and answer the questions.',
    script:`A correction to yesterday’s notice about Friday’s archive orientation. The two o’clock group will still meet in the usual classroom. Only students attending at four should go directly to the archive entrance. If your confirmation email says Room Two Twelve, that is the usual classroom, so check your time before you change where you plan to go. The ID desk normally closes at three thirty, but it will stay open until three forty-five on Friday. Anyone joining the four o’clock group who hasn’t collected a visitor pass should arrive by then. If you collected your pass earlier in the week, you can go straight to the archive. The tour itself starts on time, and late visitors will have to attend a later date.`,
    questions:[
      {text:'Who needs to disregard the room listed in their confirmation email?',options:['Students attending at two', 'Students who already have a visitor pass', 'All students who received the email yesterday', 'Students attending at four whose email lists Room 212'],key:3,why:'Only the four o’clock group has a different meeting location.'},
      {text:'A four o’clock participant already has a visitor pass. What should this student do?',options:['Be at the archive by the start of the tour', 'Visit the ID desk no later than 3:30', 'Meet the two o’clock group first', 'Wait for a corrected confirmation before leaving'],key:0,why:'The earlier deadline is for people who still need a pass.'}
    ]
  },
  {
    id:'hard-academic-talk', section:'Listening', title:'Listen to an Academic Talk', topic: 'Road Expansion', kind:'choice', seconds:70,
    prompt:'Listen to the talk and answer the questions.',
    script:`When we read a study about traffic, it seems obvious that faster roads should mean shorter commutes. But travel time can affect decisions that the original estimate treated as fixed. Suppose a city adds a lane to a route used mainly by drivers who already live nearby. At first, they get to work faster. Other drivers notice the gain and switch from side roads. Some people who were leaving before rush hour now leave later. Over a longer period, more distant neighborhoods may become attractive to people working in the city. None of these changes requires anyone to make a mistake. Each traveler responds to the conditions they experience.\n\nSo does the return of congestion prove that the new lane had no benefit? Consider a bridge that now carries more trips but takes the same number of minutes to cross at peak times. If you measure only crossing time, the outcome looks identical. If you include trips people now find worthwhile, it looks different. On the other hand, the additional driving may create costs that a traveler does not pay directly. We’d want to measure those costs before concluding that the expansion improved things overall. The main idea is that changes in travel behavior belong inside the evaluation, rather than being treated as a surprise after the project is complete.`,
    questions:[
      {text:'What is the main purpose of the talk?',options:['To explain why workers consistently underestimate commute time','To show how changes in travel behavior affect the evaluation of a road expansion','To establish that an extra lane usually makes congestion worse','To compare the cost of building bridges and roads'],key:1,why:'The examples show how travelers respond and why those responses belong in the evaluation.'},
      {text:'Why does the speaker mention people who used to leave before rush hour?',options:['To give an example of a behavioral response that can change peak traffic','To explain why side roads are normally faster','To show that new lanes make it harder to depart early','To distinguish residents from visitors'],key:0,why:'The travelers change their departure times when the route initially improves.'},
      {text:'What is true of the hypothetical bridge after the change?',options:['Fewer trips occur at peak times.', 'The bridge takes longer to cross on average.', 'The same peak crossing time can coexist with more trips.', 'Travelers pay all costs associated with their trips.'],key:2,why:'The speaker holds peak crossing time constant while increasing the number of trips.'},
      {text:'What does the speaker imply about calling a road expansion an overall success?',options:['Crossing time alone is enough.', 'Counting additional trips alone is enough.', 'A return of congestion proves it was unsuccessful.', 'Both additional travel opportunities and indirect costs matter.'],key:3,why:'The speaker explicitly weighs additional trips against costs not paid directly by drivers.'}
    ]
  },
  {
    id:'hard-sentences', section:'Writing', title:'Build a Sentence', topic: 'Scheduling and Instructions', kind:'sentence', seconds:360,
    prompt:'Arrange the necessary words. Some items include an extra word or phrase.',
    questions:[
      {text:'What did the librarian ask about the recordings?',tokens:['the recordings','could be downloaded','whether','asked','could the recordings','she'],order:[5,3,2,0,1]},
      {text:'Did the interns realize that the office was closed?',tokens:['until they arrived','had been closed','they','they had','didn’t realize','the office'],order:[2,4,5,1,0],alternatives:[[0,2,4,5,1]]},
      {text:'Why was replacing the scanner unnecessary?',tokens:['was','the problem','with','the cable','were','not the scanner'],order:[1,0,2,3,5]},
      {text:'What would have happened if you hadn’t saved the form?',tokens:['the browser','the form','had saved','would have been lost','when','closed'],order:[1,3,4,0,5],alternatives:[[4,0,5,1,3]]},
      {text:'What did the professor recommend?',tokens:['that we','before interpreting','to check','the original data','check','the result'],order:[0,4,3,1,5]},
      {text:'Who will be contacted this week?',tokens:['who','will be contacted this week','their completed forms','applicants','submitted','online','submitting'],order:[3,0,4,2,5,1]},
      {text:'Why couldn’t you use the room?',tokens:['someone else','after','by','it','had already','been reserved'],order:[3,4,5,2,0]},
      {text:'What did Jonah misunderstand about the workshop?',tokens:['how many','were','sessions','he didn’t know','required','was'],order:[3,0,2,1,4]},
      {text:'Would you have joined if you had known about it sooner?',tokens:['I would have','been announced','if','had','I would','the event','earlier'],order:[0,2,5,3,1,6]},
      {text:'What did she say about the people on the waiting list?',tokens:['receive','will applicants','an email','applicants','who are still waiting','will','this afternoon'],order:[3,4,5,0,2,6]}
    ]
  },
  {
    id:'hard-email', section:'Writing', title:'Write an Email', topic: 'An Accessible Presentation', kind:'writing', seconds:420,
    prompt:'Your team reserved a room for a Friday research presentation. The booking confirmation listed a hearing loop, but the facilities office says the system is out of service. One of your guests relies on it. Your external speaker has already booked a train and cannot change the time. Write to the campus events coordinator.',
    bullets:['Explain the problem and the timing constraint.', 'Propose one feasible replacement arrangement.', 'Request confirmation by Thursday and specify what you need to know.'],
    checklist:['Did you make the access need and the fixed start time clear?', 'Can the coordinator act on your proposed arrangement?', 'Is the confirmation request specific and polite?']
  },
  {
    id:'hard-discussion', section:'Writing', title:'Write for an Academic Discussion', topic: 'Flexible Deadlines', kind:'writing', seconds:600,
    prompt:'Your professor asks whether universities should give all first-year students the option to submit selected assignments up to 48 hours late without explaining why. Would you support such a policy? Develop your position, engage with at least one point below, and contribute something of your own. Aim for at least 100 words.',
    bullets:['Mara: Letting students use a short extension without asking for permission would help those who are reluctant to disclose personal circumstances.', 'Theo: Individual extensions may delay feedback or create scheduling problems for assignments that classmates need to review.'],
    checklist:['Do you make a decision about the proposed policy?', 'Do you develop a concrete case or condition that advances the discussion?', 'Does your reply address the underlying trade-off in one student’s argument?']
  },
  {
    id:'hard-repeat', section:'Speaking', title:'Listen and Repeat', topic: 'Exhibition Tour', kind:'speaking',
    prompt:'You are training to help visitors at a university exhibition. Repeat each sentence as exactly as you can after the cue.',
    items:[
      {audio:'hard-repeat-1',text:'Please leave large bags at the coat check.',seconds:8},
      {audio:'hard-repeat-2',text:'The smaller gallery is just past the information desk.',seconds:8},
      {audio:'hard-repeat-3',text:'The lift behind the staircase serves all three floors.',seconds:9},
      {audio:'hard-repeat-4',text:'Visitors who have booked a guided tour should wait near the entrance.',seconds:10},
      {audio:'hard-repeat-5',text:'Unless an exhibit is marked as interactive, please keep your hands off the display.',seconds:10},
      {audio:'hard-repeat-6',text:'The brochure explains why several objects were moved from the main hall to the upstairs gallery.',seconds:11},
      {audio:'hard-repeat-7',text:'If the printed guide does not answer your question, a member of staff can show you where to find more information.',seconds:12}
    ]
  },
  {
    id:'hard-interview', section:'Speaking', title:'Take an Interview', topic: 'Working in Groups', kind:'speaking',
    prompt:'Answer each interview question about learning and working in groups. Speak after the cue.',
    items:[
      {audio:'hard-interview-1',text:'Think of a time when you learned a new skill from another student. What did the student do to help you learn it?',seconds:45},
      {audio:'hard-interview-2',text:'When you work in a group, do you prefer to divide the work at the beginning or make decisions together throughout the project? Explain why.',seconds:45},
      {audio:'hard-interview-3',text:'Some instructors assign students to groups so they can work with people they do not know. Others let students choose their teammates. Which policy would you recommend and why?',seconds:45},
      {audio:'hard-interview-4',text:'Imagine a student contributes useful ideas in meetings but submits their written work late. Should the instructor consider these contributions separately when deciding the student’s grade? Explain your reasoning.',seconds:45}
    ]
  }
];
