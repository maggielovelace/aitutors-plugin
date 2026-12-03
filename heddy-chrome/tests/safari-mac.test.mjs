// Heddy in the Mac menu bar (aitutors.me PRD-v0.145.0, S2): the packaging that puts safari-mac/AppDelegate.swift
// into the Safari Xcode project, the Mac app's version and network entitlement, and the pieces of the Swift the
// owner's rulings (M1–M12) and the server contract (/api/heddy/mac/*) depend on. The Swift itself is compiled by
// `sh scripts/package-safari-app.sh` + xcodebuild; these tests pin what must not quietly drift.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, read, shippedFiles } from './helpers.mjs';

const script = () => readFileSync(join(ROOT, 'scripts/package-safari-app.sh'), 'utf8');
const swift = () => read('safari-mac/AppDelegate.swift');

// A converter-shaped project: Debug + Release for each of the four targets.
const config = (cfg, id, sdk, version = '1.0') =>
  `\t\tX /* ${cfg} configuration for PBXNativeTarget "T" */ = {\n\t\t\tisa = XCBuildConfiguration;\n\t\t\tbuildSettings = {\n` +
  `\t\t\t\tCODE_SIGN_STYLE = Automatic;\n` +
  (sdk === 'macosx' ? '\t\t\t\tENABLE_APP_SANDBOX = YES;\n' : '') +
  `\t\t\t\tMARKETING_VERSION = ${version};\n\t\t\t\tPRODUCT_BUNDLE_IDENTIFIER = ${id};\n\t\t\t\tSDKROOT = ${sdk};\n\t\t\t};\n\t\t\tname = ${cfg};\n\t\t};\n`;
const TARGETS = [
  ['me.aitutors.heddy.safari', 'iphoneos'],
  ['me.aitutors.heddy.safari.Extension', 'iphoneos'],
  ['me.aitutors.heddy.safari', 'macosx'],
  ['me.aitutors.heddy.safari.Extension', 'macosx'],
];
const project = (targets = TARGETS) => targets.map(([id, sdk]) => config('Debug', id, sdk) + config('Release', id, sdk)).join('');
const blocks = (text) => text.match(/\/\* (?:Debug|Release) configuration[\s\S]*?name = (?:Debug|Release);/g);

test('packaging copies safari-mac/AppDelegate.swift over the converter\'s Mac AppDelegate, and fails loudly without it', () => {
  const s = script();
  assert.match(s, /mac_delegate="\$project_dir\/Heddy\/macOS \(App\)\/AppDelegate\.swift"/);
  assert.match(s, /if \[ ! -f "\$mac_delegate" \]; then[\s\S]*?exit 1\s*\n\s*fi/, 'a missing template file stops the script');
  assert.match(s, /cp safari-mac\/AppDelegate\.swift "\$mac_delegate"/);
  // The copy and the project changes come after the converter ran, and before signing.
  const at = (re) => s.search(re);
  assert.ok(at(/safari-web-extension-packager/) < at(/cp safari-mac\/AppDelegate\.swift/));
  assert.ok(at(/cp safari-mac\/AppDelegate\.swift/) < at(/node scripts\/safari-mac-app\.mjs/));
  assert.ok(at(/node scripts\/safari-mac-app\.mjs/) < at(/node scripts\/safari-signing\.mjs/));
});

test('the Mac app and its extension become 1.1.5; iOS keeps its own version', async () => {
  const { macAppProject, MAC_APP_VERSION } = await import('../scripts/safari-mac-app.mjs');
  assert.equal(MAC_APP_VERSION, '1.1.5');
  const out = blocks(macAppProject(project()));
  for (const b of out) {
    const sdk = b.match(/SDKROOT = (\w+);/)[1];
    assert.match(b, new RegExp(`MARKETING_VERSION = ${sdk === 'macosx' ? '1\\.1\\.5' : '1\\.0'};`), `${sdk} version`);
  }
});

test('only the Mac APP gets com.apple.security.network.client (ENABLE_OUTGOING_NETWORK_CONNECTIONS), Debug and Release', async () => {
  const { macAppProject, NETWORK_CLIENT, MAC_APP_ID } = await import('../scripts/safari-mac-app.mjs');
  assert.equal(NETWORK_CLIENT, 'ENABLE_OUTGOING_NETWORK_CONNECTIONS = YES;');
  const once = macAppProject(project());
  assert.equal(once.split(NETWORK_CLIENT).length - 1, 2);
  for (const b of blocks(once)) {
    const isApp = b.includes(`PRODUCT_BUNDLE_IDENTIFIER = ${MAC_APP_ID};`) && b.includes('SDKROOT = macosx;');
    assert.equal(b.includes(NETWORK_CLIENT), isApp);
  }
  assert.equal(macAppProject(once).split(NETWORK_CLIENT).length - 1, 2, 'running it twice adds nothing');
});

test('a changed converter template fails the Mac step instead of shipping an app with no network', async () => {
  const { macAppProject } = await import('../scripts/safari-mac-app.mjs');
  assert.throws(() => macAppProject(project(TARGETS.slice(0, 3))), /expected 4/);
  assert.throws(() => macAppProject(project().replace(/ENABLE_APP_SANDBOX = YES;\n/g, '')), /ENABLE_APP_SANDBOX/);
});

test('signing still finds its four Release targets after the Mac step (no new target)', async () => {
  const { macAppProject } = await import('../scripts/safari-mac-app.mjs');
  const { signProject, PROFILES } = await import('../scripts/safari-signing.mjs');
  assert.equal(Object.keys(PROFILES).length, 4);
  const signed = signProject(macAppProject(project()));
  assert.equal(signed.match(/CODE_SIGN_STYLE = Manual;/g).length, 4);
});

test('the Swift never ships inside the extension zip', () => {
  assert.ok(!shippedFiles().some((f) => f.startsWith('safari-mac/')));
});

test('menu bar app: owl status item + popover, open-at-login pre-ticked, Dock goes when the window closes (M1, M11, M12)', () => {
  const s = swift();
  assert.match(s, /NSStatusBar\.system\.statusItem/);
  assert.match(s, /private let popover = NSPopover\(\)/);
  assert.match(s, /\.sink \{ \[weak self\] _, _ in self\?\.updateBadge\(\) \}/);
  assert.match(s, /var openTodos: Int \{ connected \? \(panel\?\.openTodos \?\? 0\) : 0 \}/, 'the owl counts open to-dos');
  assert.match(s, /@State var openAtLogin = true/, 'the welcome sheet starts ticked');
  assert.match(s, /SMAppService\.mainApp\.register\(\)/);
  assert.match(s, /SMAppService\.mainApp\.unregister\(\)/);
  assert.match(s, /func applicationShouldTerminateAfterLastWindowClosed\(_ sender: NSApplication\) -> Bool \{\s*return false\s*\}/);
  assert.match(s, /if !others \{ NSApp\.setActivationPolicy\(\.accessory\) \}/, 'closing the last window drops the Dock icon');
  assert.match(s, /private func showMainWindow\(\) \{\s*NSApp\.setActivationPolicy\(\.regular\)/, 'the gear brings it back');
  assert.match(s, /func applicationShouldTerminate[\s\S]*?return \.terminateCancel/, 'the converter\'s quit-after-settings keeps the menu bar');
});

test('connect: the DEFAULT browser + heddy-mac:// as the app\'s own URL type, PKCE S256, the token only in the Keychain', () => {
  const s = swift();
  assert.match(s, /static let callbackScheme = "heddy-mac"/);
  // 2026-11-22: no sign-in window. It dropped heddy-mac://connected on macOS 26 Safari and named a "(null)" app with Chrome.
  assert.doesNotMatch(s, /ASWebAuthenticationSession\(|import AuthenticationServices|presentationAnchor/);
  assert.match(s, /func application\(_ application: NSApplication, open urls: \[URL\]\)/, 'the answer arrives as a URL the app opens');
  assert.match(s, /guard let p = pending else \{ continue \}/, 'a heddy-mac:// link is ignored unless a Connect is waiting');
  assert.match(s, /items\.first\(where: \{ \$0\.name == "state" \}\)\?\.value == state/, 'the answer must match our own state');
  assert.match(s, /if !NSWorkspace\.shared\.open\(url\)/, 'the page opens in the default browser');
  assert.match(s, /URLQueryItem\(name: "state", value: state\), URLQueryItem\(name: "challenge", value: PKCE\.challenge\(verifier\)\)/);
  assert.match(s, /SHA256\.hash\(data: Data\(verifier\.utf8\)\)/);
  assert.match(s, /"\/api\/heddy\/mac\/token"\), method: "POST", body: \["code": code, "verifier": verifier\]/);
  assert.match(s, /kSecClass as String: kSecClassGenericPassword/);
  assert.doesNotMatch(s, /UserDefaults[^\n]*token/i, 'the token is never in UserDefaults');
});

test('connect never strands her: the button stays live while waiting, Cancel ends it, and the wait expires', () => {
  const s = swift();
  assert.doesNotMatch(s, /\.disabled\(store\.connecting\)/, '"Finish in …" must stay pressable');
  assert.equal((s.match(/Button\(action: actions\.cancelConnect\)/g) || []).length, 2, 'Cancel in the menu bar panel and the Dock window');
  assert.match(s, /if let p = pending, p\.isLive\(\) \{\s*openConnectPage\(p\)\s*return/, 'pressing again reopens the same page');
  assert.match(s, /static let lifetime: TimeInterval = 300/);
  assert.match(s, /DispatchQueue\.main\.asyncAfter\(deadline: \.now\(\) \+ PendingConnect\.lifetime\) \{ \[weak self\] in self\?\.connectExpired\(p\) \}/);
  assert.match(s, /private func connectExpired\(_ p: PendingConnect\) \{\s*guard pending == p else \{ return \}/, 'an old timer never ends a newer Connect');
  assert.match(s, /w\.connecting\(in: store\.connectBrowser\)/, 'the button names the browser');
});

test('package: heddy-mac:// becomes the macOS app\'s URL type, once', async () => {
  const { macAppInfoPlist, MAC_URL_SCHEME } = await import('../scripts/safari-mac-app.mjs');
  const plist = '<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">\n<plist version="1.0">\n<dict>\n\t<key>SFSafariWebExtensionConverterVersion</key>\n\t<string>27.1</string>\n</dict>\n</plist>\n';
  const once = macAppInfoPlist(plist);
  assert.equal(MAC_URL_SCHEME, 'heddy-mac');
  assert.match(once, /<key>CFBundleURLTypes<\/key>\s*<array>\s*<dict>[\s\S]*<key>CFBundleURLSchemes<\/key>\s*<array>\s*<string>heddy-mac<\/string>/);
  assert.match(once, /<key>SFSafariWebExtensionConverterVersion<\/key>/, 'keeps what the converter wrote');
  assert.equal(macAppInfoPlist(once), once, 'running it twice adds nothing');
  assert.throws(() => macAppInfoPlist('<plist><array/></plist>'), /top-level <dict>/);
  assert.match(read('scripts/package-safari-app.sh'), /node scripts\/safari-mac-app\.mjs --plist "\$project_dir\/Heddy\/macOS \(App\)\/Info\.plist"/);
});

test('the panel speaks the S1 contract: bearer GET panel every 5 minutes, to-do ops, Tonight\'s line with no lens', () => {
  const s = swift();
  assert.match(s, /static let origin = URL\(string: "https:\/\/aitutors\.me"\)!/);
  assert.doesNotMatch(s, /localhost|127\.0\.0\.1/);
  assert.match(s, /static let refreshEvery: TimeInterval = 5 \* 60/);
  assert.match(s, /"Bearer \\\(token\)", forHTTPHeaderField: "Authorization"/);
  assert.match(s, /url\("\/api\/heddy\/mac\/panel", q\)/);
  assert.match(s, /\["op": "status", "id": todo\.id, "status": status\]/);
  assert.match(s, /func toggle\(_ todo: MacPanel\.Todo\) -> Task<Void, Never>\? \{ setStatus\(todo, todo\.state == "done" \? "todo" : "done"\) \}/, 'the box: done | todo');
  assert.match(s, /func cycle\(_ todo: MacPanel\.Todo\) -> Task<Void, Never>\? \{ setStatus\(todo, TodoList\.next\(todo\.state\)\) \}/, 'the pill: todo | doing | done (M15)');
  assert.match(s, /\["op": "add", "title": title\]/);
  assert.match(s, /api\.write\("\/api\/heddy\/mac\/line"/);
  assert.doesNotMatch(s, /"lens"/, 'M9: no lens in the menu bar');
  assert.match(s, /let order = \["calm", "bright", "sleepy", "wobbly"\]/, 'the four moods the server accepts');
  assert.match(s, /case "safeguarding" where ok2xx: return \.safeguarding/, 'a tripped line shows the Childline message');
});

test('shortcuts in the ruled order, each to its aitutors.me page (M10)', () => {
  const s = swift();
  const bar = s.slice(s.indexOf('var shortcuts: some View'), s.indexOf('// MARK: - The welcome sheet'));
  const order = bar.split('Shortcut(title: ').slice(1).map((chunk) => `${chunk.match(/^w\.(\w+)/)[1]} ${chunk.match(/store\.link\("([^"]+)"\)/)[1]}`);
  assert.deepEqual(order, ['home /study', 'jotters /study/jotters', 'cards /study/cards', 'clips /study/clips', 'exams /study/exam', 'tutors /study/tutor']);
  assert.ok(bar.indexOf('Shortcut(title: w.tutors') < bar.indexOf('actions.gear'), 'the gear is last, on the right');
  // ⤢ opens the FULL-SCREEN week on the shown day since 2026-11-25 (pinned in the test of that date below).
  assert.match(s, /RoundButton\(label: w\.openCalendar, action: \{ actions\.open\(store\.fullWeekLink\(store\.panel\?\.day\)\) \}\)/);
  assert.match(s, /func link\(_ path: String\) -> URL \{ api\.url\(\(lang == \.zh \? "\/zh" : ""\) \+ path\) \}/);
});

test('public repo: client code only, no secrets or server code in the Swift', () => {
  const s = swift();
  assert.doesNotMatch(s, /sk_live|sk_test|whsec_|service_role|SUPABASE|MCP_JWT|mcpJwtSecret|createHmac/i);
});

test('"Check in today · +5 pts": derived from today\'s stamp (S1 sends no such to-do), and it leads to Tonight\'s line', () => {
  const s = swift();
  assert.match(s, /guard let p = panel, p\.day == p\.today, p\.week\.checkIns != nil,\s*let today = p\.week\.days\.first\(where: \{ \$0\.isToday \}\) else \{ return nil \}\s*return today\.checkedIn/);
  assert.match(s, /static let checkInPoints = 5/, 'lib/calendar/points.ts DAILY_CHECK_IN_POINTS');
  assert.match(s, /Button\(action: \{ if !done \{ lineFocused = true \} \}\)/);
  assert.match(s, /focus: \$lineFocused/);
  assert.match(s, /return Array\(\(doing \+ \(checkIn == false \? \[\.checkIn\(done: false\)\] : \[\]\) \+ todo\)\.prefix\(rows\)\)/, 'heads the To do rows while unticked, leaves once checked in (M15)');
  assert.match(s, /var todoRows: \[TodoRow\] \{ TodoList\.rows\(checkIn: checkInRow, todos: panel\?\.todos \?\? \[\]\) \}/);
});

// Owner 2026-11-15: "when the pointer hovers on it, please give reactions — currently looks like freezing."
const panelSource = () => {
  const s = swift();
  return s.slice(s.indexOf('struct RoundButton'), s.indexOf('// MARK: - The welcome sheet'));
};

test('hover: one style lifts on hover, darkens on press, eases in 120 ms, shows the pointing hand, and stays still when disabled', () => {
  const s = swift();
  assert.match(s, /static let hover = 0\.09/);
  assert.match(s, /static let press = 0\.14/);
  assert.match(s, /static let ease = Animation\.easeOut\(duration: 0\.12\)/);
  assert.equal(s.split('private var lit: Bool { enabled && (hovering || (hoverID != nil && preview == hoverID)) }').length - 1, 2, 'buttons AND text boxes stay still when disabled');
  assert.match(s, /\.overlay\(shape\.fill\(Color\.white\.opacity\(lit && !pressed \? amount : 0\)\)/);
  assert.match(s, /\.overlay\(shape\.fill\(Color\.black\.opacity\(enabled && pressed \? Lift\.press : 0\)\)/);
  assert.match(s, /\.onHover \{ hovering = \$0 \}\s*\.hoverCursor\(\.pointingHand, when: enabled\)/);
  assert.match(s, /NSCursor\.pop\(\)/, 'every pushed cursor is popped');
  assert.match(s, /\.onDisappear \{\s*if pushed \{ NSCursor\.pop\(\); pushed = false \}/);
  assert.doesNotMatch(s, /focusEffectDisabled/, 'keyboard focus rings still work');
});

test('hover: every control in the panel uses it (no plain buttons left)', () => {
  const p = panelSource();
  assert.doesNotMatch(p, /\.buttonStyle\(\.plain\)/);
  const ids = {
    'round buttons ‹ › ⤢': /\.buttonStyle\(NightButton\(shape: Circle\(\), edge: Night\.gold, hoverID: label\)\)/,
    'Today pill': /hoverID: "pill"/,
    'day stamps': /hoverID: "stamp:\\\(d\.day\)"/,
    'to-do rows': /hoverID: "todo:\\\(t\.id\)"/,
    'check-in row': /hoverID: "checkin"/,
    '+ Add a to-do': /textButton\(w\.addTodo, id: "add"\)/,
    'All N in My calendar': /id: "all", colour: Night\.gold\)/,
    'status pill': /hoverID: "pill:\\\(t\.id\)"/,
    'cancel ✕': /hoverID: "cancel-add"/,
    'Heddy\'s eyes': /hoverID: "eyes"/,
    'shortcuts incl. Cards badge': /hoverID: "shortcut:\\\(title\)"/,
    'gear': /hoverID: "gear"/,
    'Connect': /hoverID: "connect"/,
    'Tonight\'s line field': /\.modifier\(FieldHover\(enabled: forToday, focused: lineFocused, hoverID: "line"\)\)/,
  };
  for (const [name, re] of Object.entries(ids)) assert.match(p, re, name);
  assert.match(swift(), /struct FieldHover: ViewModifier \{[^]*?\.hoverCursor\(\.iBeam, when: enabled\)/, 'I-beam over the line, none when disabled');
  assert.match(p, /\.hoverCursor\(\.iBeam\)/, 'I-beam over the new to-do box');
  assert.match(p, /\.strokeBorder\(on \? Color\.accentColor : hover \? Night\.gold : Night\.faint/, 'the tick box answers its row');
  assert.match(p, /Button\(action: \{ store\.show\(d\.day\) \}\) \{ DayStamp\(day: d\) \}/, 'a stamp is a real control');
});

test('the day pill never says the weekday twice: "Tue · 17 Nov", "Today · Sat 14"', () => {
  const s = swift();
  assert.match(s, /if day == today \{ return \(w\.today, short\(day, w\.lang\)\) \}/);
  assert.match(s, /if day == add\(today, -1\) \{ return \(w\.yesterday, short\(day, w\.lang\)\) \}/);
  assert.match(s, /if day == add\(today, 1\) \{ return \(w\.tomorrow, short\(day, w\.lang\)\) \}/);
  assert.match(s, /return \(weekdayName\(day, w\.lang\), dayMonth\(day, w\.lang\)\)/);
  assert.match(s, /formatter\("M月d日", \.zh\)\.string\(from: d\) : formatter\("d MMM"\)\.string\(from: d\)/);
  assert.match(s, /Text\(pill\.word\)[^]*?Text\("· " \+ pill\.rest\)/);
  assert.doesNotMatch(s, /pillWord/);
});

test('ring: both lines inside the inner circle at any count, the artifact\'s sizes as the most (owner: "7/5" overflowed)', () => {
  const s = swift();
  assert.match(s, /static let textWidth: CGFloat = 30/);
  assert.match(s, /static let textHeight: CGFloat = 26/);
  assert.match(s, /static let countSize: CGFloat = 15/);
  assert.match(s, /static let captionSize: CGFloat = 8/);
  assert.match(s, /\.font\(\.system\(size: Self\.countSize, weight: \.semibold\)\)\s*\.lineLimit\(1\)\.minimumScaleFactor\(Self\.minScale\)/);
  assert.match(s, /\.font\(\.system\(size: Self\.captionSize, weight: \.medium\)\)\.foregroundColor\(Night\.soft\)\s*\.lineLimit\(1\)\.minimumScaleFactor\(Self\.minScale\)/);
  assert.match(s, /\.frame\(width: Self\.textWidth, height: Self\.textHeight\)/);
  assert.match(s, /min\(1, Double\(done \?\? 0\) \/ Double\(goal\)\)/, 'over the goal the ring stays full');
});

test('pill: always one line; the word never wraps or truncates, the date shrinks first', () => {
  const s = swift();
  assert.match(s, /Text\(pill\.word\)\.font\(\.system\(size: 14, weight: \.semibold\)\)\s*\.lineLimit\(1\)\.fixedSize\(horizontal: true, vertical: false\)\.layoutPriority\(2\)/);
  assert.match(s, /Text\("· " \+ pill\.rest\)\.font\(\.system\(size: 14\)\)\.foregroundColor\(Night\.soft\)\s*\.lineLimit\(1\)\.minimumScaleFactor\(0\.7\)\.layoutPriority\(1\)/);
});

test('to-dos (M15, design B): five rows, Doing first, a pill on each, counts in the heading, All N in My calendar', () => {
  const s = swift();
  assert.match(s, /static let rows = 5/, 'the box never grows past five');
  assert.doesNotMatch(s, /TodoFold|todosExpanded|showMore|showLess|listCeiling|ScrollView\(\.vertical\) \{ todoRows/, 'no fold, no expand, no inner scroll');
  assert.match(s, /let open = todos\.filter \{ \$0\.state != "done" \}/, 'done rows leave the list');
  assert.match(s, /case "todo": return "doing"\s*case "doing": return "done"\s*default: return "todo"/, 'To do → Doing → Done → To do');
  assert.match(s, /case "doing": return lang == \.zh \? "进行中" : "Doing"\s*case "done": return lang == \.zh \? "已完成" : "Done"\s*default: return lang == \.zh \? "待做" : "To do"/, 'the catalog\'s statuses');
  assert.match(s, /Text\(w\.todoCounts\(p\.openTodos, p\.doneToday \?\? 0\)\)/, '"N open · M done" in the heading');
  assert.match(s, /textButton\(w\.addTodo, id: "add"\)[^]*?Spacer\(minLength: 0\)[^]*?textButton\(w\.allInCalendar\(p\.openTodos\), id: "all", colour: Night\.gold\) \{ actions\.open\(store\.link\("\/study\/calendar"\)\) \}/, 'Add left, All N right, one line');
  assert.match(s, /Button\(action: \{ store\.cycle\(t\) \}\)/, 'the pill cycles');
  assert.match(s, /Tickbox\(on: t\.state == "done", doing: t\.state == "doing"\)/, 'Doing: the blue ring');
  assert.match(s, /static let doing = Color\(hex: 0x7AA7FF\)/);
  assert.match(s, /handleWrite\(r, revert: before\)/, 'a refused write rolls back');
  assert.match(s, /case \.ok\(_, let itemId\):[^]*?if let itemId \{ showAdded\(id: itemId, title: title\) \}/, 'an added to-do shows at once, with the id the server gave it (owner ruling)');
  assert.match(s, /static let slide: Double = 0\.15/);
  assert.match(s, /withAnimation\(\.easeInOut\(duration: TodoList\.slide\)\) \{ panel = p \}/, 'a row leaving slides');
});

test('eyes: the site\'s blink + gaze, only while the popover shows, never with Reduce Motion', () => {
  const s = swift();
  assert.match(s, /static let blinkPeriod: TimeInterval = 6\.5/);
  assert.match(s, /static let gazePeriod: TimeInterval = 11/);
  assert.match(s, /\(0\.34, 0\.1\)/);
  assert.match(s, /\(0\.22, CGPoint\(x: 3\.2, y: -1\)\)/);
  assert.match(s, /TimelineView\(\.animation\(minimumInterval: 1\.0 \/ 30, paused: !animating\)\)/, 'no timeline while not animating');
  assert.match(s, /var eyesAnimating: Bool \{ panelVisible && !reduceMotion \}/);
  assert.match(s, /HeddyEyes\(mood: store\.mood, animating: store\.eyesAnimating,/);
  assert.match(s, /func popoverWillShow[^]*?store\.reduceMotion = NSWorkspace\.shared\.accessibilityDisplayShouldReduceMotion[^]*?store\.panelVisible = true/);
  assert.match(s, /func popoverDidClose\(_ notification: Notification\) \{\s*store\.panelVisible = false/);
  assert.match(s, /popover\.delegate = self/);
  assert.match(s, /lookUp: eyesHover && !store\.reduceMotion/);
});

test('new to-do box: Esc and ✕ cancel, clicking away only closes an empty box, a failure shows in red', () => {
  const s = swift();
  assert.match(s, /\.onExitCommand \{ onExit\?\(\) \}/);
  assert.match(s, /focus: \$addFocused, onExit: store\.cancelAdd\)/);
  assert.match(s, /Button\(action: store\.cancelAdd\) \{\s*Icons\.close/);
  assert.match(s, /\.onChange\(of: addFocused\) \{ _, focused in if !focused \{ store\.blurAdd\(\) \} \}/);
  assert.match(s, /if let e = store\.addError \{\s*Text\(e\)\.font\(\.system\(size: 12\)\)\.foregroundColor\(Night\.test\)/);
});

test('the bottom-right button wears heddy.app\'s mascot (heddy-focus.svg on the SiteChrome tile); its menu is unchanged', () => {
  const s = swift();
  const bar = s.slice(s.indexOf('var shortcuts: some View'), s.indexOf('// MARK: - The welcome sheet'));
  assert.match(bar, /Button\(action: actions\.gear\) \{\s*HeddyMascot\(size: Self\.mascotSize\)/);
  assert.doesNotMatch(bar, /Icons\.gear/);
  assert.match(bar, /\.buttonStyle\(NightButton\(shape: RoundedRectangle\(cornerRadius: 8\), hoverID: "gear"\)\)\s*\.help\(w\.heddyMenu\)\s*\.accessibilityLabel\(w\.heddyMenu\)/);
  assert.match(s, /var heddyMenu: String \{ lang == \.zh \? "Heddy 菜单" : "Heddy menu" \}/);
  // the tile, as SiteChrome.tsx draws it
  assert.match(s, /RoundedRectangle\(cornerRadius: 10 \* k\)/);
  assert.match(s, /Color\(hex: 0x1C3763\), location: 0\), \.init\(color: Color\(hex: 0x0B1120\), location: 0\.78\)/);
  assert.match(s, /center: UnitPoint\(x: 0\.26, y: 0\.14\)/);
  assert.match(s, /\.frame\(width: 31 \* k, height: 31 \* k\)\s*\.offset\(x: 2 \* k, y: \(34 - 31 \+ 2\) \* k\)/, 'owl 31 at left 2, bottom -2');
  assert.match(s, /Circle\(\)\.fill\(Self\.amber\)\s*\.frame\(width: 6 \* k, height: 6 \* k\)/);
  assert.match(s, /\.offset\(x: \(34 - 4 - 6\) \* k, y: 4 \* k\)/, 'the dot at top 4 / right 4');
  assert.match(s, /\.clipShape\(RoundedRectangle\(cornerRadius: 10 \* k\)\)/);
  // the owl, path for path (heddy-focus.svg)
  for (const piece of [
    /body\.move\(to: pt\(60, 18\)\); body\.addCurve\(to: pt\(96, 62\), control1: pt\(82, 18\), control2: pt\(96, 36\)\)/,
    /wl\.move\(to: pt\(33, 54\)\); wl\.addCurve\(to: pt\(33, 99\), control1: pt\(21, 64\), control2: pt\(21, 88\)\)/,
    /tuft\.move\(to: pt\(55\.5, 18\)\); tuft\.addQuadCurve\(to: pt\(64\.5, 18\), control: pt\(60, 8\.5\)\)/,
    /face\.move\(to: pt\(60, 38\)\); face\.addQuadCurve\(to: pt\(37, 62\), control: pt\(39, 41\)\)/,
    /beak\.move\(to: pt\(60, 67\)\); beak\.addLine\(to: pt\(54\.5, 72\)\)/,
    /\(46\.0, 13\.5, 6\.7, 49\.5, 53\.2, 2\.4\), \(74, 11, 5\.6, 76\.8, 53\.8, 2\)/,
    /static let star = Color\(hex: 0x238744\)/,
    /static let wing = Color\(hex: 0xECEBE5\)/,
  ]) assert.match(s, piece);
  assert.doesNotMatch(s, /heddy-wing|heddy-pupil|heddy-body/, 'the SVG\'s animation classes are not carried over');
});

test('Mentor\'s composer: today before 21:00 in place of Tonight\'s line, flipping at 21:00 while open; Enter opens the room', () => {
  const s = swift();
  assert.match(s, /static let lineOpensHour = 21/);
  assert.equal(s.match(/lineOpensHour = /g).length, 1, 'the hour is written in one place');
  assert.match(s, /!isToday \|\| calendar\.component\(\.hour, from: now\) >= lineOpensHour/);
  assert.match(s, /let opens = calendar\.date\(byAdding: \.hour, value: lineOpensHour, to: start\)!/);
  assert.doesNotMatch(s, /18:00/, 'no stale 18:00 left in the comments');
  assert.match(s, /TimelineView\(\.explicit\(MentorComposer\.flips\(after: Date\(\)\)\)\) \{ _ in\s*if MentorComposer\.showsLine\(isToday: p\.day == p\.today, now: previewNow \?\? Date\(\)\) \{\s*lineRow\(p\)\s*\} else \{\s*mentorRow\(p\)/);
  assert.match(s, /eveningRow\(p\)\.padding\(\.top, 10\)/);
  assert.doesNotMatch(s, /\n\s+lineRow\(p\)\.padding/, 'the line row is only reached through the switch');
  assert.match(s, /var askMentorPlaceholder: String \{ lang == \.zh \? "问 Mentor，或加到日历" : "Ask Mentor, or add to your calendar" \}/);
  // Enter: the link, then clear; empty does nothing
  assert.match(s, /guard let url = MentorComposer\.askURL\(store\.askText, day: p\.today, base: store\.link\("\/study\/calendar"\)\) else \{ return \}\s*store\.askText = ""\s*actions\.open\(url\)/);
  assert.match(s, /URLQueryItem\(name: "day", value: day\), URLQueryItem\(name: "ask", value: String\(t\.prefix\(askMax\)\)\)/);
  assert.match(s, /replacingOccurrences\(of: "\+", with: "%2B"\)/);
  // the row matches the line row: 44×40 crest box + 40-high box, the same fills and borders
  assert.match(s, /MentorCrest\(\)\s*\.frame\(width: 26, height: 26\)\s*\.frame\(width: 44, height: 40\)\s*\.background\(RoundedRectangle\(cornerRadius: 10\)\.fill\(Night\.field\)\)/);
  assert.match(s, /\.modifier\(FieldHover\(enabled: true, focused: askFocused, hoverID: "ask"\)\)/);
  // the crest is the calendar's MentorMark
  assert.match(s, /static let ring = Color\(hex: 0x2F8A53\)/);
  assert.match(s, /for \(x, o\) in \[\(33\.0, 1\.0\), \(50, 0\.5\), \(67, 0\.25\)\]/);
  assert.match(s, /ctx\.stroke\(disc, with: \.color\(Self\.ring\), lineWidth: 3\)/);
});

// M14 (owner, 11-16): the Dock window is "D1 · Hero only" — the learner home's hero, not the converter's
// "Heddy's extension is currently on…" page. The words come from the feed (aitutors lib/learner/quest-hero.ts, the
// builder /study renders); these pin what the window must keep doing.
test('Dock window (M14): the hero in SwiftUI replaces the converter window; closing it still drops the Dock icon (M12)', () => {
  const s = swift();
  assert.doesNotMatch(s, /NSStoryboard\(name: "Main"/, 'the storyboard window is never made again');
  assert.match(s, /for w in NSApp\.windows where w\.contentViewController is ViewController \{\s*w\.orderOut\(nil\)\s*w\.close\(\)\s*\}[^]*?addObserver\(self, selector: #selector\(anyWindowWillClose/, 'put away BEFORE the close observer exists');
  assert.match(s, /NSHostingController\(rootView: DockView\(store: store, model: dock, actions: dockActions\(\)\)\)/);
  assert.match(s, /win\.title = "Heddy"/);
  assert.match(s, /win\.styleMask = \[\.titled, \.closable, \.miniaturizable, \.fullSizeContentView\]/, 'titled, so M12\'s close handler counts it');
  assert.match(s, /if !others \{ NSApp\.setActivationPolicy\(\.accessory\) \}/);
  assert.match(s, /static let dockWidth: CGFloat = 540/, 'the artifact\'s window, 542 less its border');
});

test('Dock window (M14): same client and token as the menu bar, hero=1 only from the window', () => {
  const s = swift();
  assert.match(s, /if hero \{ q\.append\(URLQueryItem\(name: "hero", value: "1"\)\) \}/);
  assert.match(s, /await api\.panel\(token: t\.token, day: nil, lang: lang, hero: true\)/, 'the window: today, with the hero');
  assert.match(s, /switch await api\.panel\(token: t\.token, day: viewDay, lang: lang\) \{/, 'the menu bar: no hero');
  assert.equal(s.split('URLSession(configuration:').length - 1, 1, 'one client');
  assert.match(s, /if self\.dockVisible \{ await self\.store\.refreshHero\(\) \} else \{ await self\.store\.refresh\(\) \}/, 'one request per tick');
});

test('Dock window (M14): every word of the hero is the feed\'s; links open their place in Safari, same-site only', () => {
  const s = swift();
  const view = s.slice(s.indexOf('struct DockView: View'), s.indexOf('// MARK: - The app'));
  for (const field of ['h.dayLine', 'h.greeting.lead', 'h.sub', 'h.tiles', 'h.more', 'h.mentor.label', 'h.mentor.href', 'h.mentorAsk']) assert.ok(view.includes(field), field);
  assert.doesNotMatch(view, /"(Quest|Prize|Start|more for tonight|Three things|Hi )/, 'no hero word is typed in the app');
  assert.match(s, /urlForApplication\(withBundleIdentifier: "com\.apple\.Safari"\)/);
  assert.match(s, /guard href\.hasPrefix\("\/"\), !href\.hasPrefix\("\/\/"\)/);
  assert.match(view, /model\.moreOpen \{ moreList\(more\) \}/, '"N more for tonight" opens in the window');
});

test('Dock window (M14): the foot is the extension\'s one line; Safari Settings still works and Heddy stays running', () => {
  const s = swift();
  assert.match(s, /SFSafariExtensionManager\.getStateOfSafariExtension\(withIdentifier: extensionBundleIdentifier\)/);
  assert.match(s, /SFSafariApplication\.showPreferencesForExtension\(withIdentifier: extensionBundleIdentifier\) \{ error in\s*if let error \{ NSLog/);
  const foot = s.slice(s.indexOf('private var foot: some View'), s.indexOf('// MARK: - The app'));
  assert.match(foot, /case \.off:[^]*?w\.turnOnInSafari/, 'off: the old "Turn on Heddy in Safari" button');
  assert.match(foot, /w\.heddyOnInSafari/);
  assert.match(foot, /w\.safariSettings/);
  assert.doesNotMatch(foot, /terminate/, 'never quits like the converter did');
});

// Owner, 11-17 (the real window on their Mac): ONE bar, "Pi is in" with the professor's crest, the Prize's chest as
// on /study. /study (aitutors QuestHome.tsx + app/study/quest-home.css) is the reference for the tiles and icons.
test('Dock window polish: the bar is drawn INTO the title bar, not below it', () => {
  const s = swift();
  const view = s.slice(s.indexOf('struct DockView: View'), s.indexOf('// MARK: - The app'));
  assert.match(view, /\.onGeometryChange\(for: CGFloat\.self, of: \{ \$0\.safeAreaInsets\.top \}\) \{ titleBarHeight = \$0 \}/, 'the bar is as tall as the real title bar');
  assert.match(view, /if titleBarHeight > 0 \{ titleBar\(height: titleBarHeight\) \}[^]*?\.ignoresSafeArea\(\)/, 'drawn in the title bar\'s own space');
  assert.doesNotMatch(view, /VStack\(spacing: 0\) \{\s*titleBar\b/, 'never a second bar stacked under the title bar');
  assert.match(s, /DockWindow\.dress\(win, model: dock\)/);
  assert.match(s, /win\.titlebarAppearsTransparent = true\s*win\.titleVisibility = \.hidden/);
});

test('Dock window polish: "Pi is in" carries the professor\'s crest, for every tutor the hero can name', () => {
  const s = swift();
  for (const [id, glyph, ini] of [['mentor', 'mentor', 'M'], ['pi', 'pi', 'π'], ['quill', 'quill', 'Q'], ['darwin', 'leaf', 'D'], ['curie', 'atom', 'C'], ['newton', 'apple', 'N'], ['harari', 'hourglass', 'H'], ['mercator', 'compass', 'Mr']]) {
    assert.ok(s.includes(`"${id}": ("${glyph}", "${ini}")`), `${id} → ${glyph}/${ini} (lib/tutor/faculty.ts)`);
    assert.ok(s.includes(`case "${glyph}":`), `the ${glyph} glyph is drawn`);
  }
  assert.match(s, /if let id = crestId \{ TutorCrest\(tutorId: id\)\.frame\(width: 34, height: 34\) \}/, '34 px inside a tile (.qh-q .qh-crest)');
  assert.doesNotMatch(s, /Text\("● " \+ i\)/, 'no plain dot in place of the crest');
});

test('Dock window polish: the Prize\'s chest is /study\'s .qh-chest', () => {
  const s = swift();
  const chest = s.slice(s.indexOf('struct DockChest: View'), s.indexOf('struct TutorCrest: View'));
  assert.match(chest, /UnevenRoundedRectangle\(topLeadingRadius: 8, bottomLeadingRadius: 6, bottomTrailingRadius: 6, topTrailingRadius: 8\)/);
  assert.match(chest, /\.frame\(width: 44, height: 36\)/);
  assert.match(chest, /Self\.lid, location: 0\.42\),\s*\.init\(color: Self\.band, location: 0\.42\), \.init\(color: Self\.band, location: 0\.5\)/, 'the band across the lid, 42–50 %');
  assert.match(chest, /static let lid = Study\.gold/);
  assert.match(s, /static let gold = Color\(hex: 0xD3A84C\)/, '--q-gold');
  assert.match(chest, /RoundedRectangle\(cornerRadius: 3\)\.fill\(Self\.keyhole\)\.frame\(width: 9, height: 11\)\.offset\(y: 36 \* 0\.36\)/);
  assert.match(chest, /static let glow = Color\(hex: 0xE9C46A/);
});

test('the owl opens over a full-screen app: show and key the panel BEFORE activating Heddy', () => {
  const s = swift();
  const body = s.slice(s.indexOf('private func showPanel()'), s.indexOf('func popoverWillShow'));
  const show = body.indexOf('popover.show(');
  const key = body.indexOf('makeKeyAndOrderFront');
  const activate = body.indexOf('NSApp.activate');
  assert.ok(show > 0 && key > show && activate > key, 'show, then make key, then activate — activating first jumps to the Dock window\'s Space');
  assert.match(s, /collectionBehavior\.insert\(\[\.canJoinAllSpaces, \.fullScreenAuxiliary\]\)/, 'the panel window may sit on a full-screen Space');
});

test('second display (owner, 2026-11-30): the panel joins every Space, never moveToActiveSpace', () => {
  const s = swift();
  // moveToActiveSpace sent the panel to the MAIN display's Space when the owl was clicked over a full-screen
  // browser on the other screen: the popover opened unseen and closed. canJoinAllSpaces excludes it.
  assert.doesNotMatch(s, /insert\(\[[^\]]*\.moveToActiveSpace/, 'never moveToActiveSpace on the panel');
  assert.match(s, /collectionBehavior\.remove\(\.moveToActiveSpace\)/);
  const body = s.slice(s.indexOf('private func showPanel()'), s.indexOf('func popoverWillShow'));
  assert.ok(body.indexOf('joinEverySpace(') < body.indexOf('popover.show('), 'set before the window is ordered in, too');
  const will = s.slice(s.indexOf('func popoverWillShow'), s.indexOf('func popoverDidClose'));
  assert.match(will, /joinEverySpace\(/);
});

test('panel (owner, 2026-11-25): a checked-in day is a ✓, TODAY opens the calendar, ⤢ the full-screen week, times fit', () => {
  const s = swift();
  assert.match(s, /if day\.checkedIn \{\s*Image\(systemName: "checkmark"\)/, 'a check-in is a tick, not a filled number that reads as today');
  assert.match(s, /if day\.isToday \{\s*Circle\(\)\.strokeBorder\(Night\.gold, style: StrokeStyle\(lineWidth: 2, dash: \[4, 3\]\)\)/, 'today alone keeps the dashed gold ring');
  assert.match(s, /Button\(action: \{ actions\.open\(store\.dayLink\(p\.day\)\) \}\) \{ todayBoxBody\(p\)/);
  assert.match(s, /hoverID: "today"/);
  assert.match(s, /RoundButton\(label: w\.openCalendar, action: \{ actions\.open\(store\.fullWeekLink\(store\.panel\?\.day\)\) \}\)/);
  assert.match(s, /URLQueryItem\(name: "view", value: "week"\), URLQueryItem\(name: "full", value: "1"\), URLQueryItem\(name: "date", value: day\)/);
  assert.match(s, /Text\(time\)[^\n]*\.lineLimit\(1\)\.fixedSize\(\)\.frame\(minWidth: 40/, '"3:30pm–5:00pm" is never cut to "3:3…"');
});

// PRD-v0.169.0 slices 4–5 (owner 2026-12-02, R16): the Dock window IS the /study ring hero, at 540. Every word is the
// feed's `ring`; the drawing follows the web's (aitutors QuestHome.tsx ringTile, components/progress/ring-svg.tsx).
test('ring hero (R16): drawn from the feed\'s `ring` when present, the legacy hero otherwise', () => {
  const s = swift();
  assert.match(s, /let ring: Lenient<RingHero>\?/, 'the ring is optional and lenient: an older or newer feed never fails the decode');
  assert.match(s, /init\(from decoder: Decoder\) throws \{ value = try\? T\(from: decoder\) \}/);
  assert.match(s, /if let r = h\.ring\?\.value \{ ringHero\(r\) \} else \{ hero\(h\) \}/);
});

test('ring hero (R2, R10, R11): rings with eyes, "Progress Rings ›" under them as one link, legend, no Mentor button', () => {
  const s = swift();
  const v = s.slice(s.indexOf('private func ringHero('), s.indexOf('// ── the hero (a feed before'));
  assert.match(v, /ProgressRings\(rings: \["get", "keep", "redo"\]\.map/, 'outer Get it, middle Keep it, inner Redo it');
  assert.match(v, /eyes: true\)/);
  assert.match(v, /actions\.open\(h\.progress\.href\)/);
  assert.match(v, /Text\(h\.progress\.label\)/);
  assert.match(v, /accessibilityLabel\(h\.progress\.aria\)/);
  assert.match(v, /legend\(rings, week: h\.week\)/);
  assert.doesNotMatch(v, /h\.mentor|hoverID: "mentor"|mentorAsk/, 'R11: no Mentor button in the ring hero');
  assert.doesNotMatch(v, /"(Get it|Keep it|Redo it|Progress Rings|This week|Quest|Prize|弄懂|记牢|做对)/, 'no hero word is typed in the app');
});

test('ring hero (R3, R6, R7, R9): one tile per ring in order, its own ring in the corner, an aligned foot, the Prize line', () => {
  const s = swift();
  const tile = s.slice(s.indexOf('struct RingTile: View'), s.indexOf('struct DockView: View'));
  assert.match(tile, /ProgressRings\(rings: \[\(tile\.ring, tile\.ringProgress\)\]\)/, 'the tile wears its week\'s ring');
  assert.match(tile, /done \? "✓" : \(tile\.ringCount \?\? ""\)/, '✓ once tonight\'s part is done; no number when unread');
  assert.match(tile, /TutorCrest\(tutorId: \$0\)/, 'real crests');
  assert.match(tile, /\.frame\(height: 34, alignment: \.leading\)/, 'the icon row is one height on every tile');
  assert.match(tile, /if tile\.canGo, let v = tile\.verb \{ button\(v\) \}/);
  assert.match(s, /var canGo: Bool \{ href != nil && verb != nil && tone != "done" \}/, 'the web\'s canGo');
  assert.match(tile, /NightButton\(shape: RoundedRectangle\(cornerRadius: 16\)/);
  const v = s.slice(s.indexOf('private func ringHero('), s.indexOf('// ── the hero (a feed before'));
  assert.match(v, /RingTile\(tile: t, lang: store\.lang, open: actions\.open\)/);
  assert.match(v, /Text\(h\.prize\.text\)/);
  assert.match(v, /model\.moreOpen \{ ringMoreList\(more\) \}/, 'R8: more opens in the window, grouped by ring');
});

test('ring hero: the rings are the Progress page\'s geometry (start at 12 o\'clock, deep → bright, tip, laps)', () => {
  const s = swift();
  const r = s.slice(s.indexOf('struct ProgressRings: View'), s.indexOf('struct RingTile: View'));
  assert.match(r, /let w = S \* 0\.105/);
  assert.match(r, /let gap = S \* 0\.014/);
  assert.match(r, /CGPoint\(x: c \+ r \* sin\(a\), y: c - r \* cos\(a\)\)/, 'angle 0 is 12 o\'clock, clockwise');
  assert.match(r, /RingColours\.deep\(col\)\.opacity\(0\.42\)/, '0 %: the brighter track and its start dot');
  assert.match(r, /if p > 0\.92 \{/, 'the shadow under the tip near the close');
  assert.match(r, /"×\\\(n\)"/, 'the ×N pill past one lap');
  assert.match(s, /get = Set\(a: rgb\(0x238744\), b: rgb\(0x7BE08F\)/);
  assert.match(s, /keep = Set\(a: rgb\(0x2F6FB0\), b: rgb\(0x7CC4FF\)/);
  assert.match(s, /redo = Set\(a: rgb\(0xDC9400\), b: rgb\(0xFFD166\)/);
});
