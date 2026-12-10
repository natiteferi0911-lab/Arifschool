// The page's static layout (header, views, dialogs). The screens fill it in.
// Each part moves into an Effect UI component as the screens are rebuilt.
export const shell = `
<header class="top"><div class="wrap">
  <div class="sw">
    <a class="logo" href="#home" id="hdrLogo"><i id="hdrIcon">A</i><span id="hdrName">Arif School</span></a>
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
      <div class="tswitch" role="tablist" aria-label="What to browse"><button role="tab" data-ty="Courses" class="on">Courses <span id="nC"></span></button><button role="tab" data-ty="Products">Digital products <span id="nP"></span></button></div>
    </div>
    <div class="catrow"><div class="chips" id="fCat"></div><button class="chip" id="moreF" aria-expanded="false">Filter</button></div><div class="chips subcats" id="fSub" hidden></div>
    <div class="morefilters" id="moreBox" hidden>
      <div><label>Price</label><div class="chips" id="fPrice"></div></div>
      <div><label for="fLevel">Difficulty</label><select id="fLevel"><option value="">Any level</option><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select></div>
      <div><label for="fLang">Language</label><select id="fLang"><option value="">Any language</option><option>Amharic</option><option>English</option><option>Afaan Oromoo</option></select></div>
    </div>
    <p class="mut small" id="count" style="margin:0 0 12px"></p>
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
    <button class="on" data-t="community">Community</button><button data-t="classroom">Classroom</button><button data-t="calendar">Calendar</button><button data-t="members">Members</button><button data-t="leaderboard">Leaderboard</button><button data-t="about">About</button>
  </div></div>
  <div class="band"><div class="wrap" id="schoolBody"></div></div>
</section>

<!-- STUDENT -->
<section data-view="student"><div class="band"><div class="wrap dash">
  <nav class="side"><a href="#student-courses">My courses</a><a href="#student-schools">My schools</a><a href="#student-favorites">Favorites</a><a href="#student-calendar">Calendar</a><a href="#student-earnings">Affiliate and earnings</a><a href="#student-settings">Account settings</a></nav>
  <div id="stuMain" style="display:grid;gap:24px"></div>
</div></div></section>

<!-- INSTRUCTOR -->
<section data-view="instructor"><div class="band"><div class="wrap dash">
  <nav class="side"><a href="#instructor">Dashboard</a><a href="#instructor-courses">My courses</a><a href="#instructor-students">Students</a><a href="#instructor-community" data-com>Student questions</a><a href="#school" data-com>My school</a><a href="#instructor-marketing">Marketing</a><a href="#instructor-analytics">Analytics</a><a href="#instructor-earnings">Earnings</a><a href="#pricing">Your plan</a><a href="#instructor-settings">Account settings</a></nav>
  <div id="insOv" style="display:grid;gap:24px"></div>
  <div id="insSec" style="display:grid;gap:20px" hidden></div>
</div></div></section>

<!-- ADMIN -->
<section data-view="admin"><div class="band"><div class="wrap dash"><nav class="side" id="admSide"></nav><div id="admMain" style="display:grid;gap:20px;min-width:0"></div></div></div></section>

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
    <aside><h2>Create your Arif School account</h2><p>One account for learning and teaching. Add the other role any time without a second account.</p><p class="small" style="opacity:.85">You must be 18 or older.</p><button class="btn" style="background:#fff;color:#0a0a0a;border:0" type="button" data-toast="Google sign-in connects in the real build">Continue with Google</button></aside>
    <form id="regForm" class="r1" novalidate>
      <div class="full" id="step1"><h3 style="margin-bottom:12px">How do you want to use Arif School?</h3><div class="rolepick big"><label><input type="radio" name="role" value="Student" checked><b>I want to learn</b><span class="small mut">Buy courses and digital products, join school communities and earn with affiliate links.</span></label><label><input type="radio" name="role" value="Instructor"><b>I want to teach</b><span class="small mut">Sell courses and digital products and run your own school. For individuals and institutions.</span></label></div><button type="button" class="btn pri big" id="toStep2" style="margin-top:14px">Continue</button><p class="small mut" style="margin:10px 0 0">Already have an account? <button type="button" class="lnk" id="regLogin">Log in</button></p></div>
      <div class="full stepinfo">Signing up as <b id="roleLbl">Student</b> · <button type="button" class="lnk" id="backStep">Change</button></div>
      <div class="full ins-only"><label>Instructor type</label><div class="rolepick"><label><input type="radio" name="itype" value="Individual" checked>Individual</label><label><input type="radio" name="itype" value="Institution">Institution</label></div></div>
      <div class="full ins-only"><label for="sch">School or organisation name</label><input id="sch" placeholder="Name of your school"></div>
      <div><label for="fn">First name</label><input id="fn" required autocomplete="given-name"></div>
      <div><label for="ln">Father's name</label><input id="ln" required></div>
      <div><label for="gn">Grandfather's name</label><input id="gn" required></div>
      <div><label for="dob">Date of birth</label><input id="dob" type="date" required></div>
      <div><label for="gen">Gender</label><select id="gen" required><option value="">Select</option><option>Male</option><option>Female</option></select></div>
      <div><label for="dis">Disability</label><select id="dis"><option>No</option><option>Yes</option></select></div>
      <div><label for="cc">Country code</label><select id="cc"><option>+251</option><option>+254</option><option>+1</option><option>+44</option><option>+971</option></select></div>
      <div class="w2"><label for="ph">Phone number</label><input id="ph" type="tel" required inputmode="tel" placeholder="9X XXX XXXX"></div>
      <div><label for="ctry">Country</label><select id="ctry"></select></div>
      <div><label for="city">City</label><select id="city"></select></div>
      <div><label for="em">Email</label><input id="em" type="email" required autocomplete="email"></div>
      <div class="w2"><label for="pw">Password</label><input id="pw" type="password" required autocomplete="new-password"><div class="pw"><i id="pwBar"></i></div><span class="small mut" id="pwTxt">8+ characters with upper and lower case, a number and a symbol</span></div>
      <div class="full inl"><input type="checkbox" id="tos"><label for="tos" style="margin:0;font-weight:500">I accept the terms and conditions and privacy policy</label></div>
      <div class="full inl"><input type="checkbox" id="cons" data-noreq><label for="cons" data-noreq style="margin:0;font-weight:500">Arif School may count me in reports about who it reaches, without my name (optional)</label></div>
      <div class="full err" id="regErr" role="alert"></div>
      <div class="full"><button class="btn pri" style="width:100%">Create account</button></div>
    </form>
  </div>
</div></div></section>
</main>

<footer class="mini"><div class="wrap" id="foot"></div></footer>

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
