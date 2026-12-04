const screens = [
  { id: "home", name: "Home", talk: "الصفحة الرئيسية", note: "نبدأ بفكرة المنتج: كل ساعة مساعدة تساوي رصيد وقت، من غير تبادل أموال.", path: "sa3a.community/home", section: "LEARNING JOURNEY" },
  { id: "explore", name: "Explore Skills", talk: "اكتشاف المهارات", note: "بحث وفلاتر حسب المجال والمستوى والتوفر، عشان العضو يلاقي الشخص المناسب.", path: "sa3a.community/explore", section: "LEARNING JOURNEY" },
  { id: "details", name: "Skill Details", talk: "تفاصيل المهارة", note: "قبل الطلب، بنعرض نتيجة الجلسة والمواعيد والتنسيق ورصيد الساعة بوضوح.", path: "sa3a.community/skills/photoshop", section: "LEARNING JOURNEY" },
  { id: "request", name: "Request a Skill", talk: "طلب تعلّم", note: "العضو يحدد هدفه والمواعيد المناسبة؛ إرسال الطلب لا يخصم أي رصيد.", path: "sa3a.community/requests/new", section: "LEARNING JOURNEY" },
  { id: "matching", name: "Suggested Matches", talk: "الاقتراحات المناسبة", note: "المطابقة تراعي تقاطع المهارة والوقت وطريقة الجلسة، والنتيجة استرشادية.", path: "sa3a.community/matches", section: "LEARNING JOURNEY" },
  { id: "messages", name: "Messages", talk: "الاتفاق قبل الجلسة", note: "بعد اختيار عضو، يتفق الطرفان على تفاصيل الجلسة من خلال الرسائل.", path: "sa3a.community/messages/ahmed", section: "LEARNING JOURNEY" },
  { id: "sessions", name: "Sessions & Reviews", talk: "الجلسات والتقييم", note: "نشوف الجلسات القادمة والمكتملة، وبعد الجلسة نضيف التقييم.", path: "sa3a.community/sessions", section: "LEARNING JOURNEY" },
  { id: "wallet", name: "Time Wallet", talk: "محفظة الوقت", note: "كشف يوضح الرصيد المتاح والمكتسب والمنصرف والمعلّق من غير فلوس.", path: "sa3a.community/time", section: "LEARNING JOURNEY" },
  { id: "offer", name: "Offer a Skill", talk: "مسار مشاركة المهارة", note: "المسار الثاني: العضو يضيف المهارة والخبرة والمواعيد عشان غيره يطلبها.", path: "sa3a.community/skills/new", section: "SHARE A SKILL" },
  { id: "profile", name: "My Profile", talk: "الملف الشخصي", note: "الملف يجمع المهارات المعروضة والمهارات المطلوبة والتوفر والتقييمات.", path: "sa3a.community/profile", section: "MEMBER SPACE" }
];

const root = document.getElementById("screen-root");
const demoApp = document.getElementById("demo-app");
const modalRoot = document.getElementById("modal-root");
const toastNode = document.getElementById("toast");
let activeIndex = 0;
let toastTimer;

function nav(active) {
  const links = [
    ["Explore", "explore"], ["Offer a skill", "offer"], ["Sessions", "sessions"], ["Messages", "messages"], ["Time credits", "wallet"]
  ];
  const linkHtml = links.map(function (item) {
    return '<a href="#" data-go="' + item[1] + '" class="' + (active === item[1] ? "active" : "") + '">' + item[0] + '</a>';
  }).join("");
  return '<header class="app-nav"><div class="app-nav-inner">' +
    '<a href="#" class="app-brand" data-go="home">Sa3a <small>ساعة</small></a>' +
    '<nav class="app-links" aria-label="Main navigation">' + linkHtml + '</nav>' +
    '<div class="app-member"><span class="balance-pill">6.0 h</span><span>YM</span></div>' +
    '</div></header>';
}

function footer() {
  return '<footer class="site-footer"><div><strong>Sa3a&nbsp; ساعة</strong><small>Your Skills. Your Time. Your Community.</small></div>' +
    '<div class="site-footer-links"><a href="#" data-go="explore">Explore</a><a href="#" data-go="offer">Offer a skill</a><a href="#" data-go="home">Community guidelines</a></div>' +
    '<span>© 2026 Sa3a</span></footer>';
}

function page(active, content, withFooter) {
  return nav(active) + '<main class="container">' + content + (withFooter ? footer() : "") + '</main>';
}

function heading(label, title, description) {
  return '<div class="page-heading"><p class="eyebrow">' + label + '</p><h2>' + title + '</h2><p class="lede">' + description + '</p></div>';
}

function avatar(initials, extra) {
  return '<span class="circle-avatar ' + (extra || "") + '">' + initials + '</span>';
}

function skillCard(item, extraClass) {
  return '<article class="card skill-card ' + (extraClass || "") + '" data-skill-card>' +
    '<div class="skill-top"><span class="category">' + item.category + '</span><span class="duration">60 MIN</span></div>' +
    '<h3>' + item.title + '</h3><p class="description">' + item.description + '</p>' +
    '<div class="skill-meta">' + avatar(item.initials) + '<span class="member">' + item.member + '<small>' + item.meta + '</small></span><span class="level">Intermediate</span></div>' +
    '<div class="skill-bottom"><span>Available Tue &amp; Thu</span><strong>1 credit / hour</strong></div>' +
    '<button class="secondary-button" data-go="details">View details</button></article>';
}

const skills = [
  { category: "DESIGN", title: "Photoshop fundamentals", description: "Build confidence with layers, selections and an editing workflow.", member: "Youssef A.", meta: "4.9 · Cairo", initials: "YA" },
  { category: "LANGUAGES", title: "English conversation", description: "Practice everyday speaking in a relaxed, supportive session.", member: "Ahmed R.", meta: "4.8 · Cairo", initials: "AR" },
  { category: "PROGRAMMING", title: "Python for beginners", description: "Learn core ideas through small, useful projects.", member: "Mariam F.", meta: "5.0 · Giza", initials: "MF" },
  { category: "VIDEO", title: "Short-form video editing", description: "Turn a rough clip into a clear, polished story.", member: "Omar H.", meta: "4.9 · Cairo", initials: "OH" }
];

function homeScreen() {
  const cards = skills.slice(0, 3).map(function (item) { return skillCard(item); }).join("");
  return page("home",
    '<section class="hero"><div class="hero-copy"><p class="eyebrow">LEARN TOGETHER. GIVE WHAT YOU KNOW.</p>' +
    '<h1>Your Skills Are Worth Sharing.</h1><p>Sa3a connects people who want to teach with people ready to learn. Share an hour of what you know and earn time credits to learn something new.</p>' +
    '<div class="hero-actions"><button class="primary-button" data-go="explore">Explore skills</button><button class="secondary-button" data-go="offer">Share your skills</button></div>' +
    '<span class="microcopy">One community. Many ways to grow.</span></div>' +
    '<aside class="exchange-panel"><div class="exchange-top"><span>A fair exchange</span><span>01 / 03</span></div><h3>One hour given.</h3><p>One time credit earned.</p>' +
    '<div class="exchange-flow">' + avatar("YA") + '<span>Youssef<small>Photoshop · 1 hour</small></span><b class="exchange-arrow">→</b>' + avatar("AR") + '<span>Ahmed<small>Hands-on practice</small></span></div>' +
    '<div class="confirmed-strip"><span>SESSION COMPLETED<br><small>Only after both members confirm does the credit move.</small></span><b>Confirmed</b></div></aside></section>' +
    '<section class="section"><h2 class="section-title">Popular this week</h2><p class="section-lede">Explore a few ways the community is sharing time.</p><div class="skill-grid">' + cards + '</div><div class="browse-line"><button class="quiet-button" data-go="explore">Browse all skills →</button></div></section>' +
    '<section class="section steps-panel"><div class="steps-head"><div><p class="eyebrow">HOW IT WORKS</p><h3>A simple way to keep learning</h3></div><span>SA3A IN THREE STEPS</span></div>' +
    '<div class="step-grid"><div><b>01</b><h4>Share your skills</h4><p>Create an offer with what you can teach, your format and the times that work for you.</p></div><div><b>02</b><h4>Earn time credits</h4><p>After a session is completed and confirmed, the time you gave becomes available to use.</p></div><div><b>03</b><h4>Learn something new</h4><p>Use your credits to request help from another community member.</p></div></div></section>' +
    '<section class="section credit-explainer"><div><p class="eyebrow">TIME CREDITS</p><h2 class="section-title">Your time has value here.</h2><p class="section-lede">Sa3a uses time credits instead of money. One hour of help equals one credit. Credits are awarded after completed sessions, so a booking alone never changes anyone’s balance.</p></div><div class="card equation-card"><strong>1 hour</strong><span>shared</span><em>=</em><strong>1 time credit</strong><span>earned after confirmation</span></div></section>' +
    '<section class="section"><h2 class="section-title">Members make it meaningful</h2><p class="section-lede">Real progress starts with a generous hour.</p><div class="review-grid"><article class="card review-card"><span class="stars">★★★★★</span><p>“Youssef made Photoshop feel approachable. I left with a workflow I could repeat on my own.”</p><small>Ahmed R.</small></article><article class="card review-card"><span class="stars">★★★★★</span><p>“A calm way to practice English. We picked a topic and the hour flew by.”</p><small>Mariam F.</small></article></div></section>',
    true
  );
}

function exploreScreen() {
  const items = skills.map(function (item) { return skillCard(item); }).join("");
  return page("explore", heading("EXPLORE / 142 SKILLS SHARED", "Find a skill. Meet a person.", "Browse practical sessions shared by people in your community.") +
    '<div class="search-row"><div class="field"><label for="skill-search">Search skills</label><input id="skill-search" type="search" placeholder="Try Photoshop, Figma or English"></div><div class="field"><label>NEAR YOU</label><select><option>Cairo · Online or in person</option><option>Online anywhere</option><option>Giza</option></select></div><div class="field"><label>SORT BY</label><select><option>Recommended</option><option>Highest rated</option><option>Soonest available</option></select></div></div>' +
    '<div class="categories"><span>POPULAR CATEGORIES</span><button class="choice-chip selected" aria-pressed="true">Design</button><button class="choice-chip" aria-pressed="false">Languages</button><button class="choice-chip" aria-pressed="false">Programming</button><button class="choice-chip" aria-pressed="false">Business</button><button class="choice-chip" aria-pressed="false">Creative</button></div>' +
    '<div class="explore-layout"><aside class="card filter-panel"><h3>Filters</h3><div class="filter-group"><strong>Skill level</strong><label class="check-line"><input type="checkbox"> Beginner</label><label class="check-line"><input type="checkbox" checked> Intermediate</label><label class="check-line"><input type="checkbox"> Advanced</label></div><div class="filter-group"><strong>Session format</strong><label class="check-line"><input type="checkbox" checked> Online</label><label class="check-line"><input type="checkbox"> In person</label></div><div class="filter-group"><strong>Availability</strong><label class="check-line"><input type="checkbox" checked> This week</label><label class="check-line"><input type="checkbox"> Weekends</label></div><span class="eyebrow">Time-credit exchange</span></aside>' +
    '<section><div class="results-head"><h3>Skills for you</h3><span>24 results · Recommended for Cairo</span></div><div class="explore-grid" id="explore-cards">' + items + '</div><div class="result-footer"><span>Showing 1–4 of 24 shared skills</span><span>1&nbsp;&nbsp; 2&nbsp;&nbsp; 3&nbsp;&nbsp; →</span></div></section></div>');
}

function detailsScreen() {
  const related = [
    { category: "DESIGN", title: "Figma for beginners", description: "Turn a simple idea into a tidy first prototype.", member: "Youssef A.", meta: "4.9 · Cairo", initials: "YA" },
    { category: "CREATIVE", title: "Portfolio feedback", description: "Get kind, practical notes on one portfolio case study.", member: "Youssef A.", meta: "4.9 · Cairo", initials: "YA" }
  ].map(function (item) { return skillCard(item); }).join("");
  return page("explore", '<div class="breadcrumbs"><a href="#" data-go="explore">Explore skills</a><span>›</span> Design <span>›</span> Photoshop fundamentals</div>' +
    '<div class="details-layout"><section><p class="eyebrow">DESIGN / 4.9 ★ · 18 reviews</p><h2 class="detail-title">Photoshop fundamentals</h2><p class="detail-description">Learn a confident, repeatable Photoshop workflow with a patient guide who uses it every day.</p>' +
    '<div class="detail-chips"><button class="choice-chip selected" aria-pressed="true">Intermediate</button><button class="choice-chip">60 minutes</button><button class="choice-chip">Online or in person</button></div>' +
    '<div class="detail-copy"><h3>What you’ll be able to do</h3><ul><li>Organize layers and use non-destructive edits</li><li>Make clean selections and balance color</li><li>Export a crisp image for web or portfolio use</li></ul><h3>How the session works</h3><p>We’ll start with your image and goal, then work through a short edit together. Bring a laptop with Photoshop installed. You’ll leave with a simple practice checklist.</p><h3>About Youssef</h3><p>Youssef is a product designer in Cairo who enjoys making creative tools feel less intimidating. He has helped students and early-career designers prepare visuals for class and portfolio reviews.</p><article class="card review-card"><span class="stars">★★★★★</span><p>“Youssef explained the why behind each step, not just which button to press.”</p><small>Ahmed R. · Photoshop · Completed session</small></article></div></section>' +
    '<aside class="card booking-card"><p class="eyebrow">REQUEST A SESSION</p><h3>1 hour</h3><p class="section-lede">1 time credit · no money exchanged</p><hr><strong>Choose a time</strong><div class="choice-row"><button class="choice-chip selected">Tue 17</button><button class="choice-chip">Thu 19</button></div><div class="choice-row"><button class="choice-chip selected">6:00 PM</button><button class="choice-chip">7:30 PM</button></div><label class="eyebrow">Format</label><div class="choice-row"><button class="choice-chip selected">Online</button><button class="choice-chip">Cairo · Zamalek</button></div><button class="primary-button" data-go="request">Request a session</button><small>Credits move only after the session is completed and confirmed.</small></aside></div>' +
    '<section class="section"><h2 class="section-title">Related skills</h2><p class="section-lede">Explore more from nearby members.</p><div class="related-grid">' + related + '</div></section>');
}

function requestScreen() {
  return page("explore", heading("MEMBER SPACE / MAKE A LEARNING REQUEST", "Request a skill", "Tell the community what you want to learn. A little context helps us find the right person.") +
    '<div class="form-layout"><form id="request-form" class="form-column"><div class="form-two"><div class="field"><label for="request-skill">Skill name</label><input id="request-skill" value="English conversation"></div><div class="field"><label for="request-category">Category</label><select id="request-category"><option>Languages</option><option>Design</option><option>Programming</option></select></div></div>' +
    '<div class="field"><label>Current knowledge level</label><div class="form-options"><button type="button" class="choice-chip">New to this</button><button type="button" class="choice-chip selected">Some experience</button><button type="button" class="choice-chip">Comfortable</button></div></div>' +
    '<div class="field"><label for="learning-goal">Learning goal</label><textarea id="learning-goal">I want to feel more natural speaking English in work and travel situations.</textarea><small class="microcopy">What do you want to be able to do?</small></div>' +
    '<div class="field"><label for="session-use">What would make this session useful?</label><textarea id="session-use">Practice introductions, ask follow-up questions, and get gentle corrections.</textarea><small class="microcopy">Specific goals help members prepare.</small></div>' +
    '<div class="field"><label>Preferred duration</label><div class="form-options"><button type="button" class="choice-chip">45 min</button><button type="button" class="choice-chip selected">60 min</button></div></div>' +
    '<div class="field"><label>Preferred days and times</label><div class="form-options"><button type="button" class="choice-chip">Wed</button><button type="button" class="choice-chip selected">Thu</button><button type="button" class="choice-chip selected">Evening</button><button type="button" class="choice-chip">Weekend</button></div></div>' +
    '<div class="field"><label>Preferred format</label><div class="form-options"><label class="check-line"><input type="checkbox" checked> Online</label><label class="check-line"><input type="checkbox"> In person</label></div></div>' +
    '<div class="inline-note"><b>✓</b> Your request is ready to match. No credit moves at booking.</div><div class="hero-actions"><button class="primary-button" type="submit">Submit request</button><span class="microcopy">You can edit or close your request at any time.</span></div></form>' +
    '<aside><div class="form-panel"><h3>Good requests are specific and flexible.</h3><p>Share the goal, then let the member suggest a pace that fits your level.</p></div><div class="card note-card"><p class="eyebrow">TIME CREDIT NOTE</p><p>Requesting a session does not spend a credit. Credits move after both members confirm a completed session.</p></div><p class="microcopy" style="margin-top:14px">Your request will be matched with members who offer English conversation.</p></aside></div>');
}

function matchingScreen() {
  const matches = [
    { initials: "AR", name: "Ahmed R.", meta: "English tutor · Cairo", score: "94%", offers: "English conversation · Public speaking", wants: "Photoshop · UI design", availability: "Wed / Thu evenings", why: "Offers the exact skill, has two evening slots in common, and prefers online sessions like you." },
    { initials: "MF", name: "Mariam F.", meta: "Data analyst · Giza", score: "78%", offers: "Python · Data analysis", wants: "English · UI design", availability: "Sat / Sun afternoons", why: "Shares two of your learning interests and has weekend availability; skill match is partial." },
    { initials: "SN", name: "Salma N.", meta: "Graduate student · Cairo", score: "71%", offers: "Excel · Data analysis", wants: "English · Public speaking", availability: "Thu evenings", why: "Her format and schedule fit well; English is not her main offer, so confirm scope first." }
  ].map(function (m) {
    return '<article class="card match-card"><div class="match-head">' + avatar(m.initials) + '<div><h3>' + m.name + '</h3><p>' + m.meta + '</p></div><div class="match-score">' + m.score + '<small>illustrative fit</small></div></div>' +
      '<p class="match-line"><span>Offers</span>' + m.offers + '</p><p class="match-line"><span>Wants to learn</span>' + m.wants + '</p><p class="match-line"><span>Availability ·</span>' + m.availability + '</p><div class="why-box"><b>WHY THIS MATCH</b><br>' + m.why + '</div>' +
      '<div class="match-actions"><button class="secondary-button" data-go="profile">View profile</button><button class="primary-button" data-go="messages">Send request</button></div></article>';
  }).join("");
  return page("explore", heading("REQUEST MATCHING / ENGLISH CONVERSATION", "Suggested matches", "We compared skill fit, availability overlap and preferred format. The percentages are illustrative guides, not guarantees.") +
    '<div class="categories"><span>Compared using</span><button class="choice-chip selected">Skill overlap</button><button class="choice-chip selected">Time overlap</button><button class="choice-chip selected">Format fit</button></div><div class="match-grid">' + matches + '</div>' +
    '<div class="banner-note"><strong>A good match starts a conversation.</strong><p>Members can ask questions before confirming a time. A request is not a booking, and no credit is earned or spent until the session is completed and confirmed.</p></div>');
}

function walletScreen() {
  const rows = [
    ["Helped Ahmed with Photoshop", "Nov 18 · Completed & confirmed", "+1.0 h", ""],
    ["English conversation with Ahmed", "Nov 20 · Completed & confirmed", "−1.0 h", "negative"],
    ["Helped Mariam with Python", "Nov 22 · Completed & confirmed", "+2.0 h", ""],
    ["Figma review with Salma", "Nov 24 · Confirmation pending", "1.0 h pending", ""],
    ["Data analysis with Salma", "Nov 26 · Session booked", "No credit moved", ""]
  ].map(function (row) { return '<div class="ledger-row"><div><strong>' + row[0] + '</strong><small>' + row[1] + '</small></div><b class="' + row[3] + '">' + row[2] + '</b></div>'; }).join("");
  return page("wallet", heading("MEMBER SPACE / TIME CREDITS", "Your time credits", "A clear record of time shared and time received in the Sa3a community.") +
    '<div class="wallet-stats"><article class="card wallet-stat featured"><span class="label">AVAILABLE TO USE</span><strong>6.0 hours</strong><p>Ready for your next learning session.</p></article><article class="card wallet-stat"><span class="label">TOTAL EARNED</span><strong>14.0 h</strong><p>from completed sessions</p></article><article class="card wallet-stat"><span class="label">TOTAL SPENT</span><strong>8.0 h</strong><p>on learning sessions</p></article><article class="card wallet-stat pending"><span class="label">PENDING</span><strong>1.0 h</strong><p>awaiting confirmation</p></article></div>' +
    '<div class="wallet-layout"><section class="card ledger"><div class="ledger-head"><div><h3>Recent activity</h3><span>Time credits are hours of community help, not money.</span></div><button class="quiet-button">ALL ACTIVITY⌄</button></div>' + rows + '</section>' +
    '<aside class="wallet-guide"><h3>A helpful community habit</h3><p>Time credits keep the exchange fair. Every hour given has the same value, whatever the skill.</p><h4>When credits move</h4><p>A booking alone never earns or spends time credits. Both members confirm that the session happened; then the time is recorded.</p><h4>RECENT ACTIVITY</h4><p>You shared Photoshop help with Ahmed. Your next English session is on Thu, 19 December.</p></aside></div>');
}

function sessionsScreen() {
  return page("sessions", heading("MEMBER SPACE / SESSIONS", "My sessions", "Keep track of the time you share, the skills you learn, and the people you meet.") +
    '<div class="tabs"><button class="tab active">Upcoming&nbsp; 2</button><button class="tab">Completed&nbsp; 8</button><button class="tab">Cancelled&nbsp; 1</button></div>' +
    '<div class="session-layout"><section><p class="eyebrow">UP NEXT</p><article class="card session-card"><div class="session-top"><span>ENGLISH CONVERSATION</span><span class="status">Confirmed</span></div><h3>Thu, 19 December · 6:00 PM</h3><p>with Ahmed R. · 1 hour · Online</p><div class="session-actions"><button class="secondary-button" data-go="messages">View details</button><button class="primary-button" data-go="messages">Join session</button></div></article>' +
    '<article class="card session-card"><div class="session-top"><span>EXCEL FOUNDATIONS</span><span class="status">Confirmed</span></div><h3>Sat, 21 December · 11:00 AM</h3><p>with Salma N. · 1 hour · Online</p><div class="session-actions"><button class="secondary-button" data-go="messages">View details</button><button class="primary-button" data-go="messages">Join session</button></div><small class="microcopy">1.0 h pending until completion</small></article></section>' +
    '<aside class="card review-form-card"><p class="eyebrow">COMPLETED / REVIEW</p><h3>Photoshop fundamentals</h3><p>with Ahmed R. · 18 November · 1 hour</p><hr><strong>How was your session?</strong><div class="rating-control" role="group" aria-label="Rate this session"><button data-rating="1" aria-label="1 star">★</button><button data-rating="2" aria-label="2 stars">★</button><button data-rating="3" aria-label="3 stars">★</button><button data-rating="4" aria-label="4 stars">★</button><button class="selected" data-rating="5" aria-label="5 stars">★</button></div><p class="eyebrow">5 out of 5 · Great session</p><textarea aria-label="Written feedback" placeholder="Optional written feedback">Youssef made the tools feel approachable…</textarea><button class="primary-button" data-modal="review" style="margin-top:12px">Leave a review</button><p class="microcopy" style="margin-top:9px">Your review will appear on the member profile.</p></aside></div>' +
    '<div class="confirmation-banner"><strong>Session completion is a shared confirmation.</strong><span>Credits are only transferred after the session is marked complete under Sa3a’s session rules.</span></div>');
}

function messagesScreen() {
  const people = [["AR","Ahmed R.","10:42 AM","English session tomorrow?","English conversation · Thu"],["MF","Mariam F.","Yesterday","Thanks for the practice file!","Python basics · completed"],["SN","Salma N.","Tue","Saturday works for me.","Excel foundations · confirmed"],["OH","Omar H.","Mon","I can share a short edit brief.","Video editing · request"]];
  const conversations = people.map(function (p, i) {
    return '<button class="conversation ' + (i === 0 ? "active" : "") + '" type="button"><span class="circle-avatar">' + p[0] + '</span><span><strong>' + p[1] + '</strong><small>' + p[3] + '</small><small>' + p[4] + '</small></span><span class="time">' + p[2] + '</span></button>';
  }).join("");
  return page("messages", heading("MEMBER SPACE / YOUR COMMUNITY", "Messages", "A good session starts with a clear, friendly conversation.") +
    '<div class="messages-layout"><aside class="card conversation-list"><div class="results-head"><h3>Conversations</h3><span>4</span></div><div class="field"><label for="conversation-search">Search</label><input id="conversation-search" placeholder="Search conversations"></div>' + conversations + '</aside>' +
    '<section class="card chat-panel"><div class="chat-header"><div><strong>Ahmed R.</strong><small>English conversation · Cairo</small></div><button class="quiet-button" data-go="profile">View profile</button></div>' +
    '<div class="chat-session"><div><span class="eyebrow">UPCOMING SESSION</span><p><strong>English conversation</strong></p><p>Thu, 19 December · 6:00 PM · 1 hour · Online</p></div><div><span class="status">Confirmed</span><br><button class="secondary-button" data-go="sessions" style="margin-top:8px">View session</button></div></div>' +
    '<div class="message-time">TODAY · 10:31 AM</div><div id="chat-messages" class="chat-messages"><div class="message">Hi Youssef! I saw your request for English conversation. Happy to help you practice work introductions and travel topics.</div><span class="message-time">10:34 AM</span><div class="message outgoing">That sounds great. I’d love a few gentle corrections as we talk. Thursday evening works for me.</div><span class="message-time">10:38 AM</span><div class="message">Perfect. Let’s start with a short introduction and build from there. I’ll send a prompt before the session.</div></div>' +
    '<form id="message-form" class="message-form"><input id="message-input" placeholder="Write a message…" aria-label="Write a message"><button class="primary-button" type="submit">Send</button></form></section></div>');
}

function offerScreen() {
  return page("offer", heading("MEMBER SPACE / SHARE WHAT YOU KNOW", "Offer a skill", "Share a skill you can teach. Set clear expectations and choose times that work for you.") +
    '<div class="form-layout"><form id="offer-form" class="form-column"><div class="form-two"><div class="field"><label for="offer-title">Skill name</label><input id="offer-title" value="Portfolio feedback for designers"></div><div class="field"><label for="offer-category">Category</label><select id="offer-category"><option>Design</option><option>Creative</option><option>Programming</option></select></div></div>' +
    '<div class="field"><label for="offer-description">Description</label><textarea id="offer-description" placeholder="A clear, friendly description helps the right learners find you."></textarea><small class="microcopy">Tell members what the session feels like.</small></div>' +
    '<div class="field"><label for="offer-teach">What can you teach?</label><textarea id="offer-teach">Portfolio structure, case-study storytelling, and a practical review checklist.</textarea><small class="microcopy">Share the outcomes a learner can expect.</small></div>' +
    '<div class="form-two"><div class="field"><label>Your experience level</label><div class="form-options"><button type="button" class="choice-chip">Beginner</button><button type="button" class="choice-chip selected">Intermediate</button></div></div><div class="field"><label>Session duration</label><div class="form-options"><button type="button" class="choice-chip">45 min</button><button type="button" class="choice-chip selected">60 min</button></div></div></div>' +
    '<div class="field"><label>Available days</label><div class="form-options"><button type="button" class="choice-chip selected">Tue</button><button type="button" class="choice-chip">Wed</button><button type="button" class="choice-chip selected">Thu</button><button type="button" class="choice-chip">Sat</button></div></div>' +
    '<div class="field"><label>Available times</label><div class="form-options"><button type="button" class="choice-chip selected">5:00–7:00 PM</button><button type="button" class="choice-chip">7:00–9:00 PM</button></div></div>' +
    '<div class="field"><label>Session format</label><div class="form-options"><label class="check-line"><input type="checkbox" checked> Online</label><label class="check-line"><input type="checkbox"> In person</label></div></div>' +
    '<div class="inline-note"><b>✓</b> Your listing looks ready to preview.</div><div class="hero-actions"><button class="secondary-button" type="button" data-toast="Your draft is saved in this demo.">Save draft</button><button class="primary-button" type="submit">Publish skill</button></div></form>' +
    '<aside><p class="eyebrow">LISTING PREVIEW</p><p class="section-lede">This is how learners will see your offer.</p><article class="card offer-preview"><span>DESIGN <small style="float:right;color:var(--muted)">60 MIN</small></span><h3 id="preview-title">Portfolio feedback for designers</h3><p>Get supportive, practical notes on one case study and a clear next step.</p><div class="skill-meta">' + avatar("YA") + '<span class="member">Youssef A.<small>4.9 · Cairo</small></span><span class="level">Intermediate</span></div><div class="skill-bottom"><span>Available Tue &amp; Thu</span><strong>1 credit / hour</strong></div><button class="secondary-button" data-go="details">View details</button></article><div class="card note-card" style="background:var(--amber-soft)"><h4>A helpful listing includes</h4><p>A specific learner outcome<br>A clear level and duration<br>Your real availability</p></div></aside></div>');
}

function profileScreen() {
  const offers = [
    ["PS","Photoshop fundamentals","Intermediate · 60 minutes · Online or in person"],
    ["FG","Figma for beginners","Beginner · 60 minutes · Online"],
    ["PY","Python basics","Beginner · 60 minutes · Online"],
    ["PF","Portfolio feedback for designers","Intermediate · 60 minutes · Online or in person"]
  ].map(function (item) { return '<div class="offer-row"><span class="offer-icon">' + item[0] + '</span><span><strong>' + item[1] + '</strong><small>' + item[2] + '</small></span><span class="status">Active</span></div>'; }).join("");
  return page("profile", heading("MEMBER SPACE / PROFILE", "My profile", "Manage what you share, what you want to learn and how members can reach you.") +
    '<section class="profile-overview"><article class="card identity-card">' + avatar("YA") + '<div class="identity-copy"><div class="identity-top"><h3>Youssef A.</h3><button class="secondary-button" data-toast="Profile editing is ready in the full product.">Edit profile</button></div><p>Product designer · Cairo, Egypt</p><p>I enjoy making creative tools feel approachable. I share Photoshop, Figma and Python basics, and I’m practicing English and Excel.</p><div class="profile-stats"><span>4.9 ★ · 18 reviews</span><span>12 completed sessions</span><span>Member since 2025</span></div></div></article>' +
    '<aside class="availability"><p class="eyebrow">AVAILABILITY</p><strong>Tue &amp; Thu · 5–9 PM</strong><p>Online or in person in Zamalek</p><button class="quiet-button" data-toast="Account settings opened in this demo.">Account settings</button></aside></section>' +
    '<div class="profile-columns"><section class="profile-column"><div class="results-head"><h3>Skills I offer</h3><button class="quiet-button" data-go="offer">Edit offers</button></div>' + offers + '</section>' +
    '<section class="card wanted-card"><div class="results-head"><h3>Skills I want to learn</h3><button class="quiet-button" data-go="request">Edit goals</button></div><div class="wanted-row"><button class="choice-chip">English conversation</button><span>More confident in work and travel conversations.</span></div><div class="wanted-row"><button class="choice-chip">Excel</button><span>Build a stronger foundation in formulas and charts.</span></div><div class="wanted-row"><button class="choice-chip">Data analysis</button><span>Learn to interpret a small real-world dataset.</span></div><div class="recent-review"><strong>RECENT REVIEW</strong><p>“Patient, clear and encouraging. I finally understand what I was doing in Photoshop.”</p><small>Ahmed R. · Completed session</small></div></section></div>');
}

function renderScreen(index) {
  activeIndex = (index + screens.length) % screens.length;
  const screen = screens[activeIndex];
  const renderers = {
    home: homeScreen, explore: exploreScreen, details: detailsScreen, request: requestScreen,
    matching: matchingScreen, wallet: walletScreen, sessions: sessionsScreen,
    messages: messagesScreen, offer: offerScreen, profile: profileScreen
  };
  root.innerHTML = renderers[screen.id]();
  document.getElementById("step-label").textContent = String(activeIndex + 1).padStart(2, "0") + " / " + String(screens.length).padStart(2, "0");
  document.getElementById("step-name").textContent = screen.name;
  document.getElementById("talk-title").textContent = screen.talk;
  document.getElementById("talk-note").textContent = screen.note;
  document.getElementById("address").textContent = screen.path;
  document.getElementById("journey-label").innerHTML = screen.section + ' <span>·</span> ' + (screen.id === "offer" ? "Give what you know, then meet a learner." : "Explore → Request → Meet → Confirm → Review");
  document.getElementById("progress").innerHTML = screens.map(function (step, i) {
    return '<button type="button" data-step="' + i + '" aria-label="Go to ' + step.name + '"' + (i === activeIndex ? ' aria-current="step"' : "") + '></button>';
  }).join("");
  demoApp.scrollTop = 0;
  document.getElementById("previous").disabled = activeIndex === 0;
  document.getElementById("next").textContent = activeIndex === screens.length - 1 ? "من البداية ↺" : "التالي →";
  window.scrollTo(0, 0);
}

function goTo(id) {
  const nextIndex = screens.findIndex(function (screen) { return screen.id === id; });
  if (nextIndex >= 0) renderScreen(nextIndex);
}

function showToast(message) {
  toastNode.textContent = message;
  toastNode.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(function () { toastNode.classList.remove("visible"); }, 2400);
}

function closeModal() { modalRoot.innerHTML = ""; }

function openModal(type) {
  if (type === "review") {
    modalRoot.innerHTML = '<div class="modal-backdrop" data-backdrop><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><button class="modal-close" data-close aria-label="Close">×</button><p class="eyebrow">COMPLETED SESSION</p><h2 id="modal-title">Leave a review</h2><p>Your feedback helps members decide what to learn next.</p><form id="review-form"><div class="rating-control" role="group" aria-label="Rate this session"><button type="button" data-rating="1" aria-label="1 star">★</button><button type="button" data-rating="2" aria-label="2 stars">★</button><button type="button" data-rating="3" aria-label="3 stars">★</button><button type="button" data-rating="4" aria-label="4 stars">★</button><button type="button" class="selected" data-rating="5" aria-label="5 stars">★</button></div><div class="field"><label for="review-text">Written feedback (optional)</label><textarea id="review-text" placeholder="What made the session useful?">Youssef made the tools feel approachable.</textarea></div><div class="modal-actions"><button class="primary-button" type="submit">Submit review</button><button class="secondary-button" type="button" data-close>Cancel</button></div></form></section></div>';
    return;
  }
  modalRoot.innerHTML = '<div class="modal-backdrop" data-backdrop><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><button class="modal-close" data-close aria-label="Close">×</button><p class="eyebrow">SA3A / LISTING PREVIEW</p><h2 id="modal-title">Your skill is ready to share.</h2><p>The offer is prepared for learners to discover. In Sa3a, credits move only after a completed and confirmed session.</p><div class="modal-actions"><button class="primary-button" data-go="profile">View profile</button><button class="secondary-button" data-close>Keep exploring</button></div></section></div>';
}

document.getElementById("previous").addEventListener("click", function () { renderScreen(activeIndex - 1); });
document.getElementById("next").addEventListener("click", function () { renderScreen(activeIndex + 1); });
document.getElementById("fullscreen").addEventListener("click", function () {
  if (!document.fullscreenElement && document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(function () {});
  else if (document.exitFullscreen) document.exitFullscreen();
});

document.addEventListener("click", function (event) {
  const state = event.target.closest("[data-state]");
  if (state) {
    demoApp.dataset.buttonState = state.dataset.state;
    document.querySelectorAll("[data-state]").forEach(function (button) {
      button.setAttribute("aria-pressed", button === state ? "true" : "false");
    });
    return;
  }
  const step = event.target.closest("[data-step]");
  if (step) { renderScreen(Number(step.dataset.step)); return; }
  const close = event.target.closest("[data-close]");
  if (close) { closeModal(); return; }
  if (event.target.matches("[data-backdrop]")) { closeModal(); return; }
  const go = event.target.closest("[data-go]");
  if (go) {
    event.preventDefault();
    const target = go.dataset.go;
    closeModal();
    goTo(target);
    return;
  }
  const modal = event.target.closest("[data-modal]");
  if (modal) { openModal(modal.dataset.modal); return; }
  const toastButton = event.target.closest("[data-toast]");
  if (toastButton) { showToast(toastButton.dataset.toast); return; }
  const chip = event.target.closest(".choice-chip");
  if (chip) {
    const group = chip.parentElement;
    const siblings = group.querySelectorAll(".choice-chip");
    if (siblings.length && !chip.closest(".categories") && !chip.closest(".wanted-row")) {
      siblings.forEach(function (item) { item.classList.remove("selected"); item.setAttribute("aria-pressed", "false"); });
      chip.classList.add("selected");
      chip.setAttribute("aria-pressed", "true");
    } else {
      chip.classList.toggle("selected");
      chip.setAttribute("aria-pressed", chip.classList.contains("selected") ? "true" : "false");
    }
    return;
  }
  const rating = event.target.closest("[data-rating]");
  if (rating) {
    const group = rating.closest(".rating-control");
    group.querySelectorAll("[data-rating]").forEach(function (star) {
      star.classList.toggle("selected", Number(star.dataset.rating) <= Number(rating.dataset.rating));
    });
  }
});

document.addEventListener("submit", function (event) {
  if (event.target.id === "offer-form") {
    event.preventDefault();
    const title = document.getElementById("offer-title").value.trim();
    if (title) document.getElementById("preview-title").textContent = title;
    openModal("published");
  }
  if (event.target.id === "request-form") {
    event.preventDefault();
    showToast("Request ready — no credit moved.");
    goTo("matching");
  }
  if (event.target.id === "review-form") {
    event.preventDefault();
    closeModal();
    showToast("Review saved. Your time wallet is up to date.");
    goTo("wallet");
  }
  if (event.target.id === "message-form") {
    event.preventDefault();
    const input = document.getElementById("message-input");
    const text = input.value.trim();
    if (!text) return;
    const bubble = document.createElement("div");
    bubble.className = "message outgoing";
    bubble.textContent = text;
    document.getElementById("chat-messages").appendChild(bubble);
    input.value = "";
    bubble.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }
});

document.addEventListener("input", function (event) {
  if (event.target.id === "skill-search") {
    const query = event.target.value.trim().toLowerCase();
    document.querySelectorAll("[data-skill-card]").forEach(function (card) {
      card.hidden = query && !card.textContent.toLowerCase().includes(query);
    });
  }
  if (event.target.id === "conversation-search") {
    const query = event.target.value.trim().toLowerCase();
    document.querySelectorAll(".conversation").forEach(function (item) {
      item.hidden = query && !item.textContent.toLowerCase().includes(query);
    });
  }
  if (event.target.id === "offer-title") {
    const preview = document.getElementById("preview-title");
    if (preview) preview.textContent = event.target.value || "Your skill title";
  }
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && modalRoot.innerHTML) { closeModal(); return; }
  if (event.target.matches("input, textarea, select, button")) return;
  if (event.key === "ArrowRight") renderScreen(activeIndex + 1);
  if (event.key === "ArrowLeft") renderScreen(activeIndex - 1);
});

renderScreen(0);
