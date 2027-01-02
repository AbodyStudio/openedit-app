const repo = window.OPENEDIT_REPO;
const releases = `https://github.com/${repo}/releases/latest`;
const FILES = {
	"mac-arm": /aarch64\.dmg$/,
	"mac-intel": /x64\.dmg$/,
	windows: /-setup\.exe$/,
	"linux-deb": /\.deb$/,
	"linux-appimage": /\.AppImage$/,
	android: /_android\.apk$/,
};

function visitorSystem() {
	const agent = navigator.userAgent;
	if (/Android/.test(agent)) return "Android";
	if (/iPhone|iPad/.test(agent)) return null;
	if (/Windows/.test(agent)) return "Windows";
	if (/Mac/.test(agent)) return "Mac";
	if (/Linux/.test(agent)) return "Linux";
	return null;
}

for (const link of document.querySelectorAll("[data-file]")) link.href = releases;
const system = visitorSystem();
for (const button of document.querySelectorAll("[data-os]"))
	button.classList.toggle("primary", button.dataset.os === system);

let version = "";
let downloads = 0;
const english = {};
for (const node of document.querySelectorAll("[data-i18n]"))
	english[node.dataset.i18n] = node.textContent;

function setLanguage({ language }) {
	const text = { ...english, version: "Version", ...window.OPENEDIT_TEXT[language] };
	document.documentElement.lang = language;
	document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
	for (const node of document.querySelectorAll("[data-i18n]"))
		node.textContent = text[node.dataset.i18n];
	document.querySelector("#version").textContent = version && `${text.version} ${version}`;
	const counter = document.querySelector("#downloads");
	counter.hidden = downloads === 0;
	counter.querySelector("span").textContent = countDownloads({ language });
	for (const button of document.querySelectorAll("[data-lang]"))
		button.setAttribute("aria-pressed", button.dataset.lang === language);
}

/** "1,234 downloads" with the word that the language wants for that number. */
function countDownloads({ language }) {
	const words = {
		en: { one: "download", other: "downloads" },
		fr: { one: "téléchargement", many: "de téléchargements", other: "téléchargements" },
		ar: { one: "تنزيل", two: "تنزيلان", few: "تنزيلات", many: "تنزيلًا", other: "تنزيل" },
	}[language];
	const word = words[new Intl.PluralRules(language).select(downloads)] ?? words.other;
	// Arabic says one and two with the word alone.
	if (language === "ar" && downloads <= 2) return downloads === 1 ? "تنزيل واحد" : word;
	const locale = language === "ar" ? "ar-u-nu-latn" : language;
	return `${new Intl.NumberFormat(locale).format(downloads)} ${word}`;
}

let saved = null;
try { saved = localStorage.getItem("language"); } catch {}
const asked = new URLSearchParams(location.search).get("lang");
const wanted = [asked, saved, navigator.language.slice(0, 2)].find((code) => ["en", "fr", "ar"].includes(code));
setLanguage({ language: wanted ?? "en" });
for (const button of document.querySelectorAll("[data-lang]"))
	button.addEventListener("click", () => {
		setLanguage({ language: button.dataset.lang });
		try { localStorage.setItem("language", button.dataset.lang); } catch {}
	});

// Screenshots of the editor
const shot = document.querySelector("#shot");
const tabs = document.querySelectorAll("[data-shot]");
for (const tab of tabs)
	tab.addEventListener("click", () => {
		for (const other of tabs) other.setAttribute("aria-selected", other === tab);
		shot.src = `assets/${tab.dataset.shot}-view.webp`;
		shot.alt = `OpenEdits: ${tab.textContent}`;
	});

// Browsers only start a video by themselves without sound. So the trailer plays
// muted while it is on screen, and one button restarts it with sound.
const video = document.querySelector("#trailer");
const play = document.querySelector("#trailer-play");
const sound = document.querySelector("#trailer-sound");
let isHeld = matchMedia("(prefers-reduced-motion: reduce)").matches || navigator.connection?.saveData;
let isScrolledAway = false;
const start = () => video.play().catch(() => {});
const startWithSound = () => {
	video.muted = false;
	video.currentTime = 0;
	start();
};
play.addEventListener("click", startWithSound);
sound.addEventListener("click", startWithSound);
const update = () => {
	const isIdle = video.paused && !isScrolledAway;
	play.hidden = !isIdle || (video.currentTime > 0 && !video.ended);
	sound.hidden = video.paused || !video.muted;
	video.controls = play.hidden;
};
for (const name of ["play", "pause", "ended", "volumechange"]) video.addEventListener(name, update);
video.addEventListener("pause", () => { if (!isScrolledAway) isHeld = true; });
new IntersectionObserver(([entry]) => {
	if (entry.intersectionRatio >= 0.5) {
		isScrolledAway = false;
		if (!isHeld && video.paused) start();
	} else if (!video.paused) {
		isScrolledAway = true;
		video.pause();
	}
}, { threshold: [0, 0.5] }).observe(video);

// The small silent films play while they are seen. Who wants less movement
// gets a picture and can start them.
const wantsStill = matchMedia("(prefers-reduced-motion: reduce)").matches || navigator.connection?.saveData;
const films = new IntersectionObserver((entries) => {
	for (const { target, isIntersecting } of entries) {
		if (isIntersecting) target.play().catch(() => {});
		else target.pause();
	}
}, { threshold: 0.25 });
for (const film of document.querySelectorAll("[data-loop]")) {
	if (wantsStill) film.controls = true;
	else films.observe(film);
}

if (window.OPENEDIT_DONATE) {
	for (const link of document.querySelectorAll("[data-donate]")) {
		link.href = window.OPENEDIT_DONATE;
		link.hidden = false;
	}
	document.querySelector("[data-donate-block]").hidden = false;
}

/** Before the first release there is nothing to open, so the page says that. */
function showSoon() {
	for (const link of document.querySelectorAll("[data-file]")) {
		link.removeAttribute("href");
		link.setAttribute("aria-disabled", "true");
	}
	for (const note of document.querySelectorAll(".soon")) note.hidden = false;
}

// Without this answer every button still opens the releases page.
// GitHub counts the downloads of every file, so the total needs no tracking here.
fetch(`https://api.github.com/repos/${repo}/releases?per_page=100`)
	.then((response) => (response.ok ? response.json() : Promise.reject()))
	.then((all) => {
		downloads = all
			.flatMap(({ assets }) => assets)
			.reduce((sum, asset) => sum + asset.download_count, 0);
		const release = all.find(({ draft, prerelease }) => !draft && !prerelease);
		if (!release) return showSoon();
		for (const link of document.querySelectorAll("[data-file]")) {
			const asset = release.assets.find(({ name }) =>
				FILES[link.dataset.file].test(name),
			);
			if (!asset) continue;
			link.href = asset.browser_download_url;
			const size = link.querySelector("small:not([data-i18n])");
			if (size) size.textContent = `${Math.round(asset.size / 1048576)} MB`;
		}
		version = release.tag_name.replace(/^v/, "");
		setLanguage({ language: document.documentElement.lang });
	})
	.catch(() => {});
