
import { FormEvent, useMemo, useState } from "react";
const GREMLIN_IMAGE = `${import.meta.env.BASE_URL}assets/gremlin.png`;

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const TIMES = ["8:00 AM", "9:00 AM", "10:00 AM", "12:00 PM", "3:00 PM", "5:00 PM"];
const FORMATS = ["Print", "Audio", "Digital"];

const COUNTRIES = [
  "Afghanistan", "Albania", "Algeria", "Andorra", "Angola", "Antigua and Barbuda", "Argentina", "Armenia", "Australia", "Austria", "Azerbaijan", "Bahamas", "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium", "Belize", "Benin", "Bhutan", "Bolivia", "Bosnia and Herzegovina", "Botswana", "Brazil", "Brunei", "Bulgaria", "Burkina Faso", "Burundi", "Cabo Verde", "Cambodia", "Cameroon", "Canada", "Central African Republic", "Chad", "Chile", "China", "Colombia", "Comoros", "Congo (Congo-Brazzaville)", "Costa Rica", "Croatia", "Cuba", "Cyprus", "Czechia", "Democratic Republic of the Congo", "Denmark", "Djibouti", "Dominica", "Dominican Republic", "Ecuador", "Egypt", "El Salvador", "Equatorial Guinea", "Eritrea", "Estonia", "Eswatini", "Ethiopia", "Fiji", "Finland", "France", "Gabon", "Gambia", "Georgia", "Germany", "Ghana", "Greece", "Grenada", "Guatemala", "Guinea", "Guinea-Bissau", "Guyana", "Haiti", "Holy See", "Honduras", "Hungary", "Iceland", "India", "Indonesia", "Iran", "Iraq", "Ireland", "Israel", "Italy", "Ivory Coast", "Jamaica", "Japan", "Jordan", "Kazakhstan", "Kenya", "Kiribati", "Kuwait", "Kyrgyzstan", "Laos", "Latvia", "Lebanon", "Lesotho", "Liberia", "Libya", "Liechtenstein", "Lithuania", "Luxembourg", "Madagascar", "Malawi", "Malaysia", "Maldives", "Mali", "Malta", "Marshall Islands", "Mauritania", "Mauritius", "Mexico", "Micronesia", "Moldova", "Monaco", "Mongolia", "Montenegro", "Morocco", "Mozambique", "Myanmar", "Namibia", "Nauru", "Nepal", "Netherlands", "New Zealand", "Nicaragua", "Niger", "Nigeria", "North Korea", "North Macedonia", "Norway", "Oman", "Pakistan", "Palau", "Palestine State", "Panama", "Papua New Guinea", "Paraguay", "Peru", "Philippines", "Poland", "Portugal", "Qatar", "Romania", "Russia", "Rwanda", "Saint Kitts and Nevis", "Saint Lucia", "Saint Vincent and the Grenadines", "Samoa", "San Marino", "Sao Tome and Principe", "Saudi Arabia", "Senegal", "Serbia", "Seychelles", "Sierra Leone", "Singapore", "Slovakia", "Slovenia", "Solomon Islands", "Somalia", "South Africa", "South Korea", "South Sudan", "Spain", "Sri Lanka", "Sudan", "Suriname", "Sweden", "Switzerland", "Syria", "Tajikistan", "Tanzania", "Thailand", "Timor-Leste", "Togo", "Tonga", "Trinidad and Tobago", "Tunisia", "Turkey", "Turkmenistan", "Tuvalu", "Uganda", "Ukraine", "United Arab Emirates", "United Kingdom", "United States", "Uruguay", "Uzbekistan", "Vanuatu", "Venezuela", "Vietnam", "Yemen", "Zambia", "Zimbabwe",
];

const FAQS = [
  {
    question: "Is Giveaway Gremlin really free?",
    answer: "Yes! Giveaway Gremlin is free and open source under the BSD-3 license. No ads or trials ever.",
  },
  {
    question: "Which computers can I use?",
    answer: "Downloadable on Mac, Windows, and Linux. Mac has the most testing, so let me know what you find as Windows and Linux get more real-world use.",
  },
  {
    question: "What is the privacy policy?",
    answer: "Giveaway Gremlin only runs on your computer. That means your login and the choices you make never leave it. The Giveaway Gremlin only talks to Storygraph and to the ntfy server that delivers your personal notifications.",
    link: {
      text: "Read the full Privacy Policy.",
      href: "https://github.com/rileyzuckert/Book-Giveaway-Entry-Automation/tree/main#privacy-policy",
    },
  },
  {
    question: 'How does it navigate around the "I\'m not a robot" check?',
    answer: "As you set up Giveaway Gremlin, Storygraph may show that security step at its first sign in. Follow it as normal as our Gremlin cannot solve or bypass this by itself. If the security check comes back later, Giveaway Gremlin sends you an ntfy notification and you can repeat the practice run to fix it.",
  },
  {
    question: "What if my computer is off or asleep during a scheduled run?",
    answer: "No worries if your computer is asleep, even our technology needs its beauty rest. The run happens the next time the computer wakes, with the backup tries as extra measures. If your computer is fully shut down at every try, the week is skipped.",
  },
  {
    question: "How do I turn Giveaway Gremlin off?",
    answer: "Run the setup wizard with the uninstall option, or delete the scheduled task. Then delete the folder you saved to your computer to remove everything, including your saved login. Not sure why you’d do this unless you hate me, though…",
  },
  {
    question: "Will Storygraph mind?",
    answer: "This is an unofficial tool, and automating your account may go against StoryGraph’s terms. They could limit accounts that use automation. Read their terms and use it at your own risk. That’s also why it runs once a week and moves at a slow, human pace.",
  },
];

const REPOSITORY = "https://github.com/rileyzuckert/Book-Giveaway-Entry-Automation";
const GUIDE = `${REPOSITORY}/blob/main/README-SETUP.md`;

// Vite automatically adds the GitHub Pages repository path.
const GREMLIN_IMAGE = `${import.meta.env.BASE_URL}assets/gremlin.png`;

type Errors = Partial<Record<"day" | "time" | "formats" | "country" | "username", string>>;

function SettingsForm() {
  const [day, setDay] = useState("");
  const [time, setTime] = useState("");
  const [formats, setFormats] = useState<string[]>([]);
  const [country, setCountry] = useState("");
  const [username, setUsername] = useState("");
  const [errors, setErrors] = useState<Errors>({});

  const backupRuns = useMemo(() => {
    if (!day || !time) return "";
    const index = DAYS.indexOf(day);
    return `${day} after ${time} · ${DAYS[(index + 1) % 7]} · ${DAYS[(index + 2) % 7]}`;
  }, [day, time]);

  function clear(field: keyof Errors) {
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function submit(event: FormEvent) {
    event.preventDefault();

    const next: Errors = {};

    if (!day) next.day = "Choose a day.";
    if (!time) next.time = "Choose a time.";
    if (!formats.length) next.formats = "Choose at least one format.";
    if (!country) next.country = "Choose a country.";
    if (!username.trim()) next.username = "Enter your Storygraph username.";

    setErrors(next);

    if (Object.keys(next).length) return;

    const content = JSON.stringify(
      {
        schedule: { day, time, backupRuns },
        prizeFormats: formats.map((format) => format.toLowerCase()),
        country,
        storygraphUsername: username.trim(),
      },
      null,
      2,
    );

    const url = URL.createObjectURL(new Blob([content], { type: "application/json" }));
    const link = document.createElement("a");

    link.href = url;
    link.download = "gremlin-settings.json";
    link.click();

    URL.revokeObjectURL(url);
  }

  return (
    <form className="settings-card" onSubmit={submit} noValidate aria-labelledby="settings-title">
      <header>
        <h2 id="settings-title">Set your Gremlin loose.</h2>
        <p>Only enter giveaways that match your priorities.</p>
      </header>

      <div className="schedule-fields">
        <label>
          <span>Day of the week</span>
          <select
            value={day}
            onChange={(event) => {
              setDay(event.target.value);
              clear("day");
            }}
            aria-invalid={Boolean(errors.day)}
          >
            <option value="">Choose a day</option>
            {DAYS.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
          <small className="error">{errors.day}</small>
        </label>

        <label>
          <span>Start time</span>
          <select
            value={time}
            onChange={(event) => {
              setTime(event.target.value);
              clear("time");
            }}
            aria-invalid={Boolean(errors.time)}
          >
            <option value="">Choose a time</option>
            {TIMES.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
          <small className="error">{errors.time}</small>
        </label>
      </div>

      <div className="backup" aria-live="polite">
        <strong>Your 5 backup tries.</strong>{" "}
        {backupRuns || "Choose a day and time to preview your backup runs."}
      </div>

      <fieldset>
        <legend>
          Prize formats <em>choose at least one</em>
        </legend>

        <div className="format-options">
          {FORMATS.map((format) => (
            <label key={format} className="check-option">
              <input
                type="checkbox"
                checked={formats.includes(format)}
                onChange={() => {
                  setFormats((current) =>
                    current.includes(format)
                      ? current.filter((item) => item !== format)
                      : [...current, format],
                  );
                  clear("formats");
                }}
              />
              <span>{format}</span>
            </label>
          ))}
        </div>

        <small className="error">{errors.formats}</small>
      </fieldset>

      <label>
        <span>Country</span>
        <select
          value={country}
          onChange={(event) => {
            setCountry(event.target.value);
            clear("country");
          }}
          aria-invalid={Boolean(errors.country)}
        >
          <option value="">Select your country</option>
          {COUNTRIES.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        <small className="error">{errors.country}</small>
      </label>

      <label>
        <span>Storygraph username</span>
        <input
          value={username}
          onChange={(event) => {
            setUsername(event.target.value);
            clear("username");
          }}
          placeholder="Your Storygraph username"
          autoComplete="username"
          aria-invalid={Boolean(errors.username)}
        />
        <small className="error">{errors.username}</small>
      </label>

      <button className="primary-button" type="submit">
        Download settings file
      </button>
    </form>
  );
}

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div>
        <h1 id="hero-title">
          Automated book entries
          <br />
          for greedy readers
        </h1>
        <p>Free, open-source Storygraph giveaway entry machine</p>
      </div>

      <div className="hero-download">
        <img
          className="download-gremlin"
          src={GREMLIN_IMAGE}
          alt="A small gremlin happily reading a book"
        />

        <a className="primary-button" href={REPOSITORY} target="_blank" rel="noreferrer">
          Download for Mac, Windows, or Linux
        </a>
      </div>
    </section>
  );
}

function SetupGuide() {
  const [detailsOpen, setDetailsOpen] = useState(false);

  return (
    <section className="setup-card" aria-labelledby="setup-title">
      <header className="section-heading">
        <h2 id="setup-title">One setup, endless entries</h2>
        <p>Set up takes around 10 minutes.</p>
      </header>

      <p className="need-box">
        <strong>You’ll need:</strong> a StoryGraph account, a computer, and a phone for
        notifications (using the free ntfy app).
      </p>

      {/* All four setup steps now display in one vertical column. */}
      <div
        className="steps"
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 1fr)",
          width: "100%",
          gap: "16px",
        }}
      >
        <article className="step step-one">
          <span className="number">1</span>
          <div>
            <h3>Choose your settings</h3>
            <p>
              Pick the day, time, prize types and country in the form, then download your settings
              file. Skip this step and the installer will ask you instead.
            </p>
          </div>
        </article>

        <article className="step step-two">
          <span className="number">2</span>
          <div>
            <h3>Download and unzip</h3>
            <p>
              Download the ZIP from{" "}
              <a href={REPOSITORY} target="_blank" rel="noreferrer">
                GitHub
              </a>
              , unzip it, and keep the folder in your home folder, not Downloads. If you made a
              settings file, drop it inside.
            </p>
          </div>
        </article>

        <article className="step step-three">
          <span className="number">3</span>
          <div>
            <h3>Run the installer</h3>
            <p>
              Double-click the installer in the folder. It asks for your StoryGraph login (saved
              only on your computer), sets up phone notifications, and creates your weekly schedule.
            </p>

            <div className="computer-details">
              <button
                type="button"
                onClick={() => setDetailsOpen(!detailsOpen)}
                aria-expanded={detailsOpen}
              >
                <span>Details by computer:</span>
                <span>{detailsOpen ? "−" : "+"}</span>
              </button>

              {detailsOpen && (
                <div className="details-answer">
                  <p>
                    <strong>Mac:</strong> Open the installer and approve it in Privacy &amp;
                    Security if prompted.
                  </p>
                  <p>
                    <strong>Windows:</strong> Unzip the download first, then run the Windows
                    installer.
                  </p>
                  <p>
                    <strong>Linux:</strong> Make the installer executable, then run it from the
                    folder.
                  </p>
                </div>
              )}
            </div>
          </div>
        </article>

        <article className="step step-four">
          <span className="number">4</span>
          <div>
            <h3>Sign in once</h3>
            <p>
              A browser window opens. If you see an “I’m not a robot” security question, click it
              yourself.
            </p>

            <div className="done">
              <strong>Now you’re done!</strong>
              <span>You’ll get a notification on your phone each week.</span>
            </div>
          </div>
        </article>
      </div>

      <div className="guide-link">
        <p>Stuck? The full setup guide has every step and troubleshooting.</p>
        <a href={GUIDE} target="_blank" rel="noreferrer">
          Open the guide
        </a>
      </div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="faq-card" aria-labelledby="faq-title">
      <h2 id="faq-title">FAQ</h2>

      <div>
        {FAQS.map((item, index) => {
          const isOpen = open === index;

          return (
            <article className="faq-item" key={item.question}>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : index)}
                aria-expanded={isOpen}
              >
                <span>{item.question}</span>
                <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
              </button>

              <div className={`faq-answer ${isOpen ? "open" : ""}`}>
                <div>
                  <p>{item.answer}</p>

                  {item.link && (
                    <a href={item.link.href} target="_blank" rel="noreferrer">
                      {item.link.text}
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <p>
        Let’s read together!{" "}
        <a
          href="https://app.thestorygraph.com/profile/rileyzuckert"
          target="_blank"
          rel="noreferrer"
        >
          Storygraph @rileyzuckert
        </a>
      </p>

      <p>© 2026 Riley Zuckert (rileyzuckert)</p>

      <p>
        <a href={`${REPOSITORY}#disclaimers`} target="_blank" rel="noreferrer">
          Disclaimers
        </a>{" "}
        /{" "}
        <a href={REPOSITORY} target="_blank" rel="noreferrer">
          GitHub
        </a>{" "}
        / See more from rileyzuckert
      </p>

      <img src={GREMLIN_IMAGE} alt="" />
    </footer>
  );
}

export default function App() {
  return (
    <main className="site-shell">
      <div className="site-grid">
        <aside className="settings-column">
          <SettingsForm />
        </aside>

        <div className="content-column">
          <Hero />
          <SetupGuide />
          <Faq />
          <Footer />
        </div>
      </div>
    </main>
  );
}
