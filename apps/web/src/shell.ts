// The page's static layout (header, views, dialogs). The screens fill it in.
// Each part moves into an Effect UI component as the screens are rebuilt.
export const shell = `
<header class="top"><div class="wrap">
  <div class="sw">
    <a class="logo" href="#home" id="hdrLogo"><i id="hdrIcon" class="mk"><img src="/arif-mark.png" alt="" width="34" height="34"></i><span id="hdrName">Arif School</span></a>
    <button class="swb" id="swBtn" aria-label="Switch school" aria-expanded="false"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M8 9l4-4 4 4M8 15l4 4 4-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    <nav class="swm" id="nav" hidden></nav>
  </div>
  <form class="hsearch" id="hsearch"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 20l-4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><input id="hq" placeholder="Search for anything" aria-label="Search"></form>
  <div class="tools">
    <select id="lang" class="notr" aria-label="Language / ቋንቋ / Afaan"><option value="en">EN</option><option value="am">አማ</option><option value="om">OM</option></select>
    <select id="cur" aria-label="Currency"><option>ETB</option><option>USD</option></select>
    <button class="btn sm thb" id="thBtn" aria-label="Switch to dark mode"></button>
    <button class="btn sm verb" id="verBtn" hidden aria-label="Verify your identity"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M9 12l2 2 4-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="vt">Verify</span><i class="vdot" aria-hidden="true"></i></button>
    <button class="btn sm cartb" id="cartBtn" aria-label="Saved favorites"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg><b id="cartN">0</b></button>
    <div id="acct" class="acct"></div>
  </div>
</div></header>


<main>
<!-- HOME -->
<section data-view="home">
  <div class="disc"><div class="wrap">
    <div class="dhead">
      <h1 id="dTitle">Learn skills that pay you</h1>
      <p>or <a href="#teach" id="dSub">teach your own</a></p>
      <div class="bigsearch"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 20l-4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><input id="q2" placeholder="Search for anything" aria-label="Search courses, products and instructors"></div>
      <div class="tswitch" role="tablist" aria-label="What to browse"><button role="tab" data-ty="Courses" class="on"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5" width="13" height="14" rx="2"/><path d="M15.5 10l6-3.5v11l-6-3.5"/></svg> Courses</button><button role="tab" data-ty="Products"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M12 12v6M9 15l3 3 3-3"/></svg> Digital products</button><button role="tab" data-ty="Memberships"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a5.5 5.5 0 0 1 3.5 6"/></svg> Memberships</button></div>
    </div>
    <div class="catrow"><div class="chips" id="fCat"></div><div class="fctl"><div class="fsort"><select id="fSort" data-noreq aria-label="Sort by"><option value="pop">Most popular</option><option value="new">Newest</option><option value="rate">Highest rated</option><option value="low">Lowest price</option><option value="high">Highest price</option></select></div><div class="fwrap"><button class="fbtn" id="moreF" aria-expanded="false" aria-controls="moreBox"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M7 12h10M10 18h4"/></svg> <span>Filters</span><b class="fcnt" id="fCnt" hidden></b></button>
        <div class="fpanel" id="moreBox" hidden>
          <div><label for="fCatS" data-noreq>Category</label><select id="fCatS" data-noreq></select></div>
          <div><label for="fSubS" data-noreq>Subcategory</label><select id="fSubS" data-noreq></select></div>
          <div><label for="fPriceS" data-noreq>Price</label><select id="fPriceS" data-noreq><option value="All">Any price</option><option value="Free">Free</option><option value="Paid">Paid</option></select></div>
          <div><label for="fLevel" data-noreq>Level</label><select id="fLevel" data-noreq><option value="">Any level</option><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select></div>
          <div class="fpfoot"><button type="button" class="btn" id="fClear">Clear all</button><button type="button" class="btn pri" id="fDone">Show results</button></div>
        </div>
      </div></div></div><div class="chips subcats" id="fSub" hidden></div>
    <div class="fbar">
      <p class="mut small" id="count" style="margin:0"></p>

    </div>
    <div class="grid dgrid" id="grid"></div>
    <div class="pager"><button class="on" aria-current="page">1</button><button disabled>2</button><button disabled>3</button></div>
    <div id="homeStories"></div>
    <p class="note" style="text-align:center">Courses, instructors, prices and ratings on this page are sample data.</p>
  </div></div>
</section>

<!-- COURSE -->
<section data-view="course"><div class="band"><div class="wrap cd" id="courseBox"></div></div></section>

<!-- SCHOOL -->
<section data-view="learn"><div class="band"><div class="wrap" id="learnBox"></div></div></section>
<section data-view="school">
  <div class="stabs"><div class="wrap" id="stabs">
    <button class="on" data-t="community">Community</button><button data-t="classroom">Classroom</button><button data-t="calendar">Calendar</button><button data-t="membership">Membership</button><button data-t="leaderboard">Leaderboard</button><button data-t="about">About</button>
  </div></div>
  <div class="band"><div class="wrap" id="schoolBody"></div></div>
</section>

<!-- STUDENT -->
<section data-view="student"><div class="band"><div class="wrap dash">
  <nav class="side sidei"><a href="#student-courses"><svg class="sic" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m10 9.5 4.5 2.5-4.5 2.5z"/></svg>My courses</a><a href="#student-schools"><svg class="sic" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10 12 5l9 5-9 5z"/><path d="M7 12.5V16c0 1.4 2.2 3 5 3s5-1.6 5-3v-3.5"/></svg>My schools</a><a href="#student-calendar"><svg class="sic" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>Calendar</a><span class="sdiv" aria-hidden="true"></span><a href="#student-earnings"><svg class="sic" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 10h18M16 15h2"/></svg>Affiliate and earnings</a><span class="sdiv" aria-hidden="true"></span><a href="#student-notifications"><svg class="sic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>Notifications</a><a href="#student-settings"><svg class="sic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.8 1.2V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-2.8-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3.2 14H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.2-2.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 10 3.2V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 2.8 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.7 1.7 0 0 0 20.8 10H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>Account settings</a><a role="button" tabindex="0" data-sup><svg class="sic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5V14M12 17h.01"/></svg>Customer support</a></nav>
  <div id="stuMain" style="display:grid;gap:24px"></div>
</div></div></section>

<!-- INSTRUCTOR -->
<section data-view="instructor"><div class="band"><div class="wrap dash">
  <nav class="side sidei"><a href="#instructor"><svg class="sic" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg>Dashboard</a><a href="#instructor-courses"><svg class="sic" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m10 9.5 4.5 2.5-4.5 2.5z"/></svg>My courses</a><a href="#school" data-com><svg class="sic" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10 12 5l9 5-9 5z"/><path d="M7 12.5V16c0 1.4 2.2 3 5 3s5-1.6 5-3v-3.5"/></svg>My school</a><a href="#instructor-memberships"><svg class="sic" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/></svg>Memberships</a><a href="#instructor-community" data-com><svg class="sic" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M10 10a2 2 0 1 1 2.8 1.8c-.5.3-.8.7-.8 1.2M12 15.5h.01"/></svg>Student questions</a><a href="#instructor-assignments"><svg class="sic" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4h6v3H9z"/><path d="M9 5.5H6.5A1.5 1.5 0 0 0 5 7v12.5A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V7a1.5 1.5 0 0 0-1.5-1.5H15"/><path d="m9 14 2 2 4-4"/></svg>Assignments<b class="sbadge" id="insAsgN" hidden></b></a><a href="#instructor-calendar"><svg class="sic" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>Calendar</a><span class="sdiv" aria-hidden="true"></span><a href="#instructor-earnings"><svg class="sic" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 10h18M16 15h2"/></svg>Earnings</a><a href="#instructor-marketing"><svg class="sic" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11v2a1 1 0 0 0 1 1h3l6 4V6L7 10H4a1 1 0 0 0-1 1z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>Marketing</a><span class="sdiv" aria-hidden="true"></span><a href="#instructor-notifications"><svg class="sic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>Notifications<b class="sbadge" id="insNotiN" hidden></b></a><a href="#pricing"><svg class="sic" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/></svg>Your plan</a><a href="#instructor-settings"><svg class="sic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.8 1.2V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-2.8-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3.2 14H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.2-2.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 10 3.2V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 2.8 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.7 1.7 0 0 0 20.8 10H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>Account settings</a><a role="button" tabindex="0" data-sup><svg class="sic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5V14M12 17h.01"/></svg>Customer support</a></nav>
  <div id="insOv" style="display:grid;gap:24px"></div>
  <div id="insSec" style="display:grid;gap:20px" hidden></div>
</div></div></section>

<!-- ADMIN -->
<section data-view="admin"><div class="band"><div class="wrap dash"><nav class="side sidei" id="admSide"></nav><div id="admMain" style="display:grid;gap:20px;min-width:0"></div></div></div></section>

<!-- PRICING -->
<section data-view="pricing"><div class="band"><div class="wrap">
  <h1 style="margin-bottom:8px">Plans for instructors and institutions</h1>
  <p class="mut" style="margin-top:0;max-width:40em">Students learn and earn affiliate commissions for free. Instructors choose a plan.</p>
  <div class="plans" id="plans"></div>
  <h3 style="margin:32px 0 10px">Free plan publishing limit</h3>
  <div class="scroll" style="max-width:600px"><table><thead><tr><th class="n">Courses</th><th class="n">Products</th><th class="n">Total</th><th>Status</th></tr></thead><tbody id="limitTable"></tbody></table></div>
</div></div></section>

<!-- JOIN -->
<section data-view="join"><div class="band"><div class="wrap">
  <div class="reg">
    <form id="regForm" class="r1" novalidate>
      <div class="full" id="step1"><h1 class="regh">Join Arif School</h1><p class="mut" style="margin:0 0 20px;text-align:center">Choose how you want to start.</p><div class="rolecards"><label><input type="radio" name="role" value="Student" checked><span class="rci" aria-hidden="true">🎓</span><b>Student</b><span class="small mut">I want to learn</span></label><label><input type="radio" name="role" value="Instructor"><span class="rci" aria-hidden="true">🧑‍🏫</span><b>Instructor</b><span class="small mut">I want to teach</span></label></div><button type="button" class="btn pri big" id="toStep2" style="margin-top:18px;width:100%">Continue</button><button class="btn big" style="width:100%;margin-top:10px" type="button" data-toast="Google sign-in connects in the real build">Continue with Google</button><p class="small mut" style="margin:14px 0 0;text-align:center">Already have an account? <button type="button" class="lnk" id="regLogin">Log in</button></p></div>
      <div class="full stepinfo"><span class="small mut" id="stepNo">Step 1 of 2</span><h2 class="regh2" id="stepH">Your details</h2><span class="small">Signing up as <b id="roleLbl">Student</b> · <button type="button" class="lnk" id="backStep">Change</button></span></div>
      <div class="pA full ins-only"><label>Instructor type</label><div class="rolepick"><label><input type="radio" name="itype" value="Individual" checked>Individual</label><label><input type="radio" name="itype" value="Institution">Institution</label></div></div>
      <div class="pA full ins-only"><label for="sch">School or organisation name</label><input id="sch" placeholder="Name of your school"></div>
      <div class="pA"><label for="fn">First name</label><input id="fn" required autocomplete="given-name"></div>
      <div class="pA"><label for="ln">Father's name</label><input id="ln" required></div>
      <div class="pA"><label for="gn">Grandfather's name</label><input id="gn" required></div>
      <div class="pA"><label for="dob">Date of birth</label><input id="dob" type="date" required></div>
      <div class="pA"><label for="gen">Gender</label><select id="gen" required><option value="">Select</option><option>Male</option><option>Female</option></select></div>
      <div class="pA"><label for="dis">Disability</label><select id="dis"><option>No</option><option>Yes</option></select></div>
      
      <div class="pB full phrow"><div><label for="cc">Code</label><select id="cc"><option>+251</option><option>+254</option><option>+1</option><option>+44</option><option>+971</option></select></div><div><label for="ph">Phone number</label><input id="ph" type="tel" required inputmode="tel" placeholder="9X XXX XXXX"></div></div>
      <div class="pB"><label for="ctry">Country</label><select id="ctry"></select></div>
      <div class="pB"><label for="city">City</label><select id="city"></select></div>
      <div class="pB"><label for="em">Email</label><input id="em" type="email" required autocomplete="email"></div>
      <div class="pB w2"><label for="pw">Password</label><div class="pwf"><input id="pw" type="password" required autocomplete="new-password"><button type="button" class="pweye" data-eye="pw" aria-label="Show password" aria-pressed="false"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg></button></div><div class="pw"><i id="pwBar"></i></div><span class="small mut" id="pwTxt">8+ characters with upper and lower case, a number and a symbol</span></div><div class="w2 pB"><label for="pw2">Repeat password</label><div class="pwf"><input id="pw2" type="password" required autocomplete="new-password"><button type="button" class="pweye" data-eye="pw2" aria-label="Show password" aria-pressed="false"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg></button></div></div>
      <div class="pB full inl"><input type="checkbox" id="tos"><label for="tos" style="margin:0;font-weight:500">I accept the <a href="#terms" target="_blank" rel="noopener">terms and conditions</a> and <a href="#privacy" target="_blank" rel="noopener">privacy policy</a></label></div>
      <div class="pB full inl"><input type="checkbox" id="mkt" data-noreq><label for="mkt" data-noreq style="margin:0;font-weight:500">Send me news, special offers and new course alerts from Arif School</label></div>
      <div class="full err" id="regErr" role="alert"></div>
      <div class="full pA"><button type="button" class="btn pri big" id="toStepB" style="width:100%">Next</button></div><div class="full pB regnav"><button type="button" class="btn big" id="backA">Back</button><button class="btn pri big">Create account</button></div>
    </form>
  </div>
</div></div></section>

<!-- ABOUT -->
<section data-view="about"><div class="wrap info">
  <span class="eyebrow">About us</span>
  <h1>Skills that pay, taught in your language</h1>
  <p class="lead">Arif School is the online learning platform of Arifget, built in Addis Ababa. Ethiopian instructors and schools teach practical skills in Amharic, Afaan Oromoo and English, and learners pay with the methods they already use.</p>
  <div class="infogrid">
    <div class="box"><h3>Our mission</h3><p class="mut">Help young Ethiopians learn skills they can earn from, and help great teachers earn from what they know.</p></div>
    <div class="box"><h3>For learners</h3><p class="mut">Short video courses and digital products, certificates for paid courses, and school communities where you can ask questions.</p></div>
    <div class="box"><h3>For instructors</h3><p class="mut">Your own school page, your own prices and promo codes, and payouts to Telebirr, CBE Birr or M-Pesa.</p></div>
  </div>
  <div class="ctaband"><div><h2 style="margin:0">Ready to start?</h2><p class="mut" style="margin:4px 0 0">Join as a student or an instructor. It takes two minutes.</p></div><a class="btn pri big" href="#join">Create your account</a></div>
</div></section>

<!-- BLOG -->
<section data-view="blog"><div class="wrap info">
  <span class="eyebrow">Blog</span>
  <h1>Tips for learning and teaching online</h1>
  <div class="bloggrid" id="blogGrid"></div>
  
</div></section>

<!-- CONTACT -->
<section data-view="member"><div class="wrap mpage" id="memBox"></div></section>
<section data-view="contact"><div class="wrap info">
  <span class="eyebrow">Contact us</span>
  <h1>We are here to help</h1>
  <div class="contactgrid">
    <div class="box citems">
      <div><span class="cic" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg></span><span><b>Address</b><br>Addis Ababa, Ethiopia</span></div>
      <div><span class="cic" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg></span><span><b>Phone</b><br><a href="tel:+251935411030">+251935411030</a></span></div>
      <div><span class="cic" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg></span><span><b>Email</b><br><a href="mailto:contact@arifget.com">contact@arifget.com</a></span></div>
      <p class="small mut" style="margin:0">Already a student or instructor? Log in and use Contact support in your profile menu, and you get the answer in your notifications.</p>
    </div>
    <form class="box" id="ctForm" novalidate>
      <h3 style="margin:0">Send us a message</h3>
      <div><label for="ctN">Your name</label><input id="ctN" autocomplete="name"></div>
      <div><label for="ctE">Email</label><input id="ctE" type="email" autocomplete="email"></div>
      <div><label for="ctM">Message</label><textarea id="ctM" rows="5" maxlength="1000"></textarea></div>
      <span class="err" id="ctErr" role="alert"></span>
      <button class="btn pri big">Send message</button>
    </form>
  </div>
</div></section>
<section data-view="sorry"><div class="wrap sorry"><span class="scode">404</span><h1>Sorry, this is not allowed</h1><p class="mut">Arif School protects the lessons our instructors made. Close the inspect window, then go back and keep learning.</p><a class="btn pri big" href="#home">Back to home</a></div></section>

<section data-view="terms"><div class="wrap info legal"><span class="eyebrow">Legal</span><h1>Terms of Service</h1><p class="lead">These terms explain the rules for using Arif School, the online learning platform of Arifget, based in Addis Ababa, Ethiopia. By creating an account you agree to them.</p><p class="small mut legnote">Draft · Last updated 15 December 2026 · This text will be reviewed by a lawyer before launch.</p><h2>1. Who can use Arif School</h2><p>You must be at least 15 years old to create an account.</p><p>If you are under 18, a parent or guardian must agree before you buy a paid course or product, and they are responsible for the payment.</p><p>Instructors must be 18 or older to sell courses or receive payouts.</p><h2>2. Your account</h2><p>Give true information when you sign up and keep your password private. You are responsible for what happens in your account.</p><p>One person, one account. Do not share your login or sell access to a course.</p><h2>3. Buying courses and products</h2><p>Prices are shown in ETB or USD before you pay. Payments go through Arif Pay, Chapa or Destta Pay.</p><p>When you buy a course or product, you get personal access to it for as long as it stays on Arif School. You may not copy, resell or share it.</p><h2>4. Certificates</h2><p>Paid video courses give a certificate when you finish every lesson, rate the course and verify your ID. The name on the certificate comes from your ID.</p><h2>5. Instructors</h2><p>Instructors own their content and are responsible for it. They must have the right to everything they publish.</p><p>Every course and product is checked by Arif School before it goes live.</p><p>Arif School keeps a commission from each sale, shown in your plan. Your share goes to your wallet, and you can withdraw it after verifying your ID.</p><p>If we need to check a problem, such as fraud or a complaint, we can freeze your withdrawals. We tell you why. You can still sell and earn, and your money stays in your wallet.</p><p>To help you get funding, such as a loan, we can prepare an income report from your sales on Arif School and share it with a bank or licensed lender. We contact you before we share it, and you can say no. The bank decides about any loan. Arif School does not give or promise loans.</p><h2>6. Affiliates</h2><p>You can earn a percentage of the price when someone buys through your link. Fake or self-referred sales are not paid.</p><h2>7. Community rules</h2><p>Be respectful. No spam, insults, scams, adult content or sharing other people's private information.</p><p>Arif School may remove content, warn, suspend or close accounts that break these rules.</p><h2>8. Changes</h2><p>We may update these terms. If the change is important, we tell you by notification or email before it applies.</p><p class="small mut">Questions? <a href="#contact">Contact us</a>.</p></div></section>
<section data-view="privacy"><div class="wrap info legal"><span class="eyebrow">Legal</span><h1>Privacy Policy</h1><p class="lead">This policy explains what information Arif School collects, why, and the choices you have.</p><p class="small mut legnote">Draft · Last updated 15 December 2026 · This text will be reviewed by a lawyer before launch.</p><h2>1. What we collect</h2><p>Account details: your name, email, phone number, date of birth, gender, country and city.</p><p>Learning activity: courses you join, lessons you finish, quiz results, assignments and certificates.</p><p>Payments: what you bought and the payment reference. We do not store your card or mobile money PIN; Arif Pay, Chapa and Destta Pay handle that.</p><p>ID verification: the photos of your ID, used only to confirm who you are.</p><h2>2. How we use it</h2><p>To run your account, give you access to what you bought, issue certificates and pay instructors.</p><p>To keep Arif School safe, for example to stop fraud and fake accounts.</p><p>To send you news and offers, only if you said yes. You can change this any time in Account settings.</p><h2>3. Reports without your name</h2><p>If you agree, we include your information without your name in reports about learning on Arif School, for example how many people finished a course. You can turn this off in Account settings.</p><h2>4. Who can see your information</h2><p>Your instructor sees your name, progress, quiz results and assignments for their own courses.</p><p>Arif School staff see what they need to support you and check payments.</p><p>If you are an instructor, a bank or licensed lender may see your income report: your name, contact details, ID status, monthly income, income score, number of buyers and refunds. We contact you before we share it, and you can say no.</p><p>We do not sell your information.</p><h2>5. Young learners</h2><p>Learners aged 15 to 17 can use Arif School. A parent or guardian must agree before any payment. A parent can contact us to see or delete their child's information.</p><h2>6. Your choices</h2><p>You can see and correct your details in Account settings.</p><p>You can ask us to delete your account and information by contacting us.</p><h2>7. Keeping it safe</h2><p>We protect your information with passwords, secure connections and limited staff access.</p><p class="small mut">Questions? <a href="#contact">Contact us</a>.</p></div></section>
</main>

<footer class="site"><div class="wrap" id="foot"></div></footer>

<div class="drawer" id="drawer"><div class="p">
  <div style="display:flex;justify-content:space-between;align-items:center"><h2>Your cart</h2><button class="btn sm" id="closeCart">Close</button></div>
  <div id="cartList"></div>
  <div style="margin-top:auto;display:grid;gap:10px"><div style="display:flex;justify-content:space-between;font-weight:700"><span>Total</span><span id="cartTot"></span></div><button class="btn pri" id="checkout">Checkout</button><p class="note">Checkout shows who is paying before you confirm.</p></div>
</div></div>
<div class="drawer mdl" id="mdl"><div class="mbox" id="mbox" role="dialog" aria-modal="true"></div></div>
<button class="vab notr" id="vaBtn" aria-label="Voice control (Alt+V)" title="Voice control (Alt+V)"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
<div class="vap" id="vaPan" hidden role="status" aria-live="polite"><b id="vaSt">Listening…</b><span class="vtx" id="vaTx">Say a command, like "open my courses".</span><div class="vrow"><button class="btn sm" id="vaHelp">What can I say?</button><button class="btn sm" id="vaStop">Stop</button></div><span class="small mut">Voice control works in English for now.</span></div>
<div class="testbar"><label for="viewAs" style="margin:0;font-size:12px;font-weight:600">Prototype · view as</label><select id="viewAs"><option value="out">Logged out</option><option value="student">Student</option><option value="instructor">Instructor</option><option value="admin">Admin (staff)</option></select></div>
<div class="toast" id="toast" role="status"></div>

`
