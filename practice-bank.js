import {hardTasks} from './hard-bank.js';

const standardTasks = [
  {
    id: 'daily-life', section: 'Reading', title: 'Read in Daily Life', topic: 'Bike Library Notice', kind: 'choice', seconds: 90,
    prompt: 'Read the notice and answer the questions.',
    passage: 'North Campus Bike Library\n\nFriday’s workshop will take place indoors in Room 104 because the courtyard is being resurfaced. Participants who own a bicycle should bring it to the covered rack outside the room. Loan bikes are available for anyone who needs one. The workshop fee covers basic repairs, but replacement parts cost extra. If you only want to learn how to fix a flat tire, arrive by 4:30 p.m. for the last demonstration.',
    questions: [
      {text: 'Why was the workshop moved?', options: ['The classroom was too small.', 'Work is being done in the courtyard.', 'The covered rack is full.', 'A new instructor was assigned.'], key: 1},
      {text: 'Which participant might pay more than the workshop fee?', options: ['Someone who borrows a bicycle', 'Someone who arrives at 4:30 p.m.', 'Someone who needs a new part', 'Someone who uses the covered rack'], key: 2}
    ]
  },
  {
    id: 'academic-reading', section: 'Reading', title: 'Read an Academic Passage', topic: 'Cooling City Streets', kind: 'choice', seconds: 180,
    prompt: 'Read the passage and answer the questions.',
    passage: 'Why Urban Trees Cool Some Streets More Than Others\n\nThe cooling associated with urban trees comes partly from shade and partly from the water they release into the air. Although trees on adjacent streets may cast similar shadows, their cooling effects can differ. When the soil is dry, trees tend to release less water. Shade can still reduce the heat absorbed by sidewalks, but the additional cooling associated with evaporation diminishes.\n\nStreet design also matters. Wide streets may receive direct sunlight for much of the day, making shade particularly valuable. Narrow streets between tall buildings are often shaded already. Planting more trees there can improve the pedestrian experience, but the same number of trees might reduce daytime surface temperatures more on a wide, sunlit street.\n\nThese differences make it difficult to estimate cooling by counting trees alone. A city that measures only the number of trees planted may overlook whether they have enough soil and water to remain healthy, and whether their canopies cover places where people actually walk or wait.',
    questions: [
      {text: 'What does the first paragraph explain?', options: ['Why shade stops cooling sidewalks when soil dries', 'Why similar shadows can be associated with different cooling effects', 'Why trees release more water on shaded streets', 'Why adjacent streets usually have different tree species'], key: 1},
      {text: 'The word “diminishes” is closest in meaning to', options: ['spreads', 'returns', 'weakens', 'varies'], key: 2},
      {text: 'Which action would be most consistent with the author’s argument?', options: ['Plant the same number of trees on every street.', 'Estimate cooling from the age of trees alone.', 'Plant mainly on streets that already receive little sunlight.', 'Consider water availability and where people need shade.'], key: 3}
    ]
  },
  {
    id: 'choose-response', section: 'Listening', title: 'Listen and Choose a Response', topic: 'Lab Opening Hours', kind: 'choice', seconds: 20,
    prompt: 'Listen and select the best response.',
    script: 'Do you happen to know whether the lab is still open?',
    questions: [{text: 'Choose the best response.', options: ['Yes, I think it closes at nine.', 'No, I did the experiment yesterday.', 'Sure, I can open the window.', 'It happened just this morning.'], key: 0}]
  },
  {
    id: 'conversation', section: 'Listening', title: 'Listen to a Conversation', topic: 'Debate Rehearsal', kind: 'choice', seconds: 45,
    prompt: 'Listen to the conversation and answer the questions.',
    script: [
      'I booked room three for our debate rehearsal, but I just saw that it only seats six.',
      'There are nine of us. Could we use the seminar room downstairs?',
      'It’s free tomorrow, but the projector there is broken. I don’t think everyone has seen the slides.',
      'The slides are just the schedule. I can print a few copies. Let’s switch rooms before someone else books it.',
      'Great. I’ll update the reservation and tell the group.'
    ],
    questions: [
      {text: 'Why do they need a different room?', options: ['Their group will not fit.', 'The rehearsal has moved to another day.', 'Someone else reserved their room.', 'The group needs a larger screen.'], key: 0},
      {text: 'How will they handle the broken projector?', options: ['Ask staff to repair it', 'Borrow one from room three', 'Bring printed copies of the schedule', 'Send everyone recordings of the rehearsal'], key: 2}
    ]
  },
  {
    id: 'announcement', section: 'Listening', title: 'Listen to an Announcement', topic: 'Shuttle Stop Change', kind: 'choice', seconds: 40,
    prompt: 'Listen to the announcement and answer the questions.',
    script: 'Starting Monday, the shuttle will stop beside the library instead of at the student center. The regular stop will reopen when construction crews finish replacing the sidewalk. Morning and afternoon departure times will stay the same. If you use the last shuttle at night, please wait inside the library entrance. The driver will check the entrance before leaving.',
    questions: [
      {text: 'What is changing on Monday?', options: ['The shuttle fare', 'The last departure time', 'The location of a stop', 'The length of the route'], key: 2},
      {text: 'What should riders of the last shuttle do?', options: ['Wait inside the library entrance.', 'Call the driver before leaving home.', 'Walk to the student center.', 'Reserve a seat earlier in the day.'], key: 0}
    ]
  },
  {
    id: 'academic-talk', section: 'Listening', title: 'Listen to an Academic Talk', topic: 'Sunk Costs', kind: 'choice', seconds: 60,
    prompt: 'Listen to the talk and answer the questions.',
    script: 'Imagine deciding whether to repair a bicycle you seldom ride. Last month you paid a shop to replace its brakes. Today the shop says the frame also needs an expensive repair. It is tempting to approve the work because you have already spent money on the brakes. Economists call that earlier payment a sunk cost. You cannot get it back by making a different choice today. For the decision in front of you, the relevant question is whether the benefit of having the repaired bicycle exceeds the cost of repairing the frame. This doesn’t mean your experience at the shop should be ignored. The fact that two parts have failed in a month might tell you something about the likelihood of more repairs. The earlier payment itself, however, does not make the next repair a better investment.',
    questions: [
      {text: 'Why does the speaker mention the brake repair?', options: ['To explain why bikes are expensive to maintain', 'To give an example of a cost that cannot be recovered', 'To show why the shop underestimated the repair cost', 'To suggest repairing the brakes again'], key: 1},
      {text: 'What information from the past might still matter?', options: ['The exact date the brakes were repaired', 'The amount everybody else pays for repairs', 'Evidence that more parts may fail', 'How long the shop has operated'], key: 2},
      {text: 'What decision rule does the speaker emphasize?', options: ['Compare the future benefit with the new repair cost.', 'Complete any repair you have already started.', 'Always replace a bicycle after two repairs.', 'Wait until you can recover the original payment.'], key: 0}
    ]
  },
  {
    id: 'sentence-building', section: 'Writing', title: 'Build a Sentence', topic: 'Questions and Requests', kind: 'sentence', seconds: 120,
    prompt: 'Arrange the words to complete each sentence.',
    questions: [
      {text: 'What did Maya ask about the workshop?', tokens: ['would finish', 'she', 'the workshop', 'wanted to know', 'when'], order: [1, 3, 4, 2, 0]},
      {text: 'Why are you so surprised about the apartment?', tokens: ['by the river', 'so quiet', 'the apartment', 'would be', 'I didn’t expect', 'to be'], order: [4, 2, 0, 5, 1]},
      {text: 'What do we know about the tickets?', tokens: ['who', 'are eligible', 'students', 'signed up early', 'for a discount'], order: [2, 0, 3, 1, 4]}
    ]
  },
  {
    id: 'email', section: 'Writing', title: 'Write an Email', topic: 'A Study Room Closure', kind: 'writing', seconds: 420,
    prompt: 'You and two classmates planned to use a library study room on Friday to prepare for a presentation. The reservation system confirmed your booking, but you received a notice that the room will be closed. Write an email to the library coordinator.',
    bullets: ['Explain why you reserved the room.', 'Describe the problem with the reservation.', 'Ask for a specific alternative that would help your group.']
  },
  {
    id: 'discussion', section: 'Writing', title: 'Write for an Academic Discussion', topic: 'Recording Lectures', kind: 'writing', seconds: 600,
    prompt: 'Your professor is discussing whether universities should record most lectures. Should universities make recordings available to all enrolled students? Express and support your opinion, and contribute an idea of your own. Aim for at least 100 words.',
    bullets: ['Mina: Recordings make lectures more accessible to students who are ill or have scheduling conflicts.', 'Leo: If recordings are always available, students may skip class and have fewer chances to ask questions.']
  },
  {
    id: 'listen-repeat', section: 'Speaking', title: 'Listen and Repeat', topic: 'Media Center', kind: 'speaking',
    prompt: 'You are training to help visitors at a campus media center. Hear each sentence once. After the cue, repeat exactly what you heard.',
    items: [
      {audio: 'repeat-1', text: 'The equipment desk is next to the entrance.', seconds: 8},
      {audio: 'repeat-2', text: 'Please return your headphones before the center closes.', seconds: 8},
      {audio: 'repeat-3', text: 'If the recording studio is occupied, you can reserve a later time at the front desk.', seconds: 12}
    ]
  },
  {
    id: 'take-interview', section: 'Speaking', title: 'Take an Interview', topic: 'Study Habits', kind: 'speaking',
    prompt: 'Answer two questions from an interviewer about studying. Start speaking after the cue.',
    items: [
      {audio: 'interview-1', text: 'Do you prefer studying alone or with classmates? Explain your preference with a specific example.', seconds: 45},
      {audio: 'interview-2', text: 'Some students turn off their phones while studying. Do you think this is a good habit? Explain your opinion.', seconds: 45}
    ]
  }
];

function question(text, options, key, why) {
  return {text, options, key, why};
}

function readingExercise(id, title, topic, seconds, passage, questions) {
  return {id, section: 'Reading', title, topic, kind: 'choice', seconds, passage, questions,
    prompt: 'Read the passage and answer the questions.'};
}

function listeningExercise(id, title, topic, seconds, script, questions) {
  return {id, section: 'Listening', title, topic, kind: 'choice', seconds, script, questions,
    prompt: 'Listen to the audio and answer the questions.'};
}

function speakingExercise(id, title, topic, prompt, lines, seconds) {
  return {id, section: 'Speaking', title, topic, kind: 'speaking', prompt,
    items: lines.map((text, index) => ({text, seconds: seconds[index], audio: `${id}-${index + 1}`}))};
}

export const tasks = [...standardTasks, ...hardTasks];

export function practiceScore(task, answers) {
  if (task.kind === 'choice') return answers.filter((answer, index) => answer === task.questions[index].key).length;
  if (task.kind === 'sentence') return answers.filter((answer, index) => {
    const order = task.questions[index].order;
    const acceptable = [order, ...(task.questions[index].alternatives ?? [])];
    return acceptable.some(expected => expected.length === answer.length &&
      expected.every((token, position) => token === answer[position]));
  }).length;
  return null;
}

export function validPracticeAnswers(task, answers) {
  if (task.kind === 'writing') return typeof answers === 'string' && answers.length <= 16000;
  if (!Array.isArray(answers)) return false;
  if (task.kind === 'speaking') return answers.length === task.items.length && answers.every(answer => typeof answer === 'boolean');
  if (answers.length !== task.questions.length) return false;
  if (task.kind === 'choice') return answers.every((answer, index) =>
    answer === null || (Number.isInteger(answer) && answer >= 0 && answer < task.questions[index].options.length));
  return answers.every((answer, index) => Array.isArray(answer) && new Set(answer).size === answer.length &&
    answer.length <= task.questions[index].order.length &&
    answer.every(token => Number.isInteger(token) && token >= 0 && token < task.questions[index].tokens.length));
}
