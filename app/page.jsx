import Clock from '../components/Clock';
import Diagram from '../components/Diagram';
import Reveal from '../components/Reveal';

const EMAIL = 'ahmedabdelkarim252001@gmail.com';
const PHONE_DISPLAY = '+20 102 295 3963';
const PHONE_HREF = '+201022953963';
const LINKEDIN = 'https://linkedin.com/in/a7med-abdelkarim';
const LINKEDIN_LABEL = 'linkedin.com/in/a7med-abdelkarim';
const CV = '/cv/Ahmed-Abdelkarim-System-Administrator.pdf';

const Arrow = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
    <path d="M5 11L11 5M11 5H5.6M11 5v5.4" strokeLinecap="square" />
  </svg>
);

const Download = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
    <path d="M8 2v8m0 0L5 7m3 3l3-3M3 13h10" strokeLinecap="square" />
  </svg>
);

export default function Page() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <header className="hdr">
        <div className="wrap hdr__in">
          <a className="brand" href="#top" aria-label="Ahmed Abdelkarim Fadel, back to top">
            <span className="brand__mark" aria-hidden="true">
              AA
            </span>
            <span className="brand__name">Ahmed Abdelkarim Fadel</span>
          </a>

          <nav className="nav" aria-label="Sections">
            <a href="#stack">Stack</a>
            <a href="#experience">Experience</a>
            <a href="#capabilities">Capabilities</a>
            <a href="#credentials">Credentials</a>
            <a href="#contact">Contact</a>
          </nav>

          <div className="hdr__right">
            <Clock />
            <a className="btn" href={CV} download>
              <Download />
              <span>CV</span>
            </a>
          </div>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="wrap hero__grid">
            <div>
              <p className="eyebrow">
                <span className="dot" aria-hidden="true" />
                System Administrator — Egypt
              </p>
              <h1>Ahmed Abdelkarim Fadel</h1>
              <p className="hero__role">IT Specialist · Seldar Holding</p>
              <p className="hero__lead">
                I keep a live site running: VMware ESXi hosts, automated Veeam and Acronis backups, Sophos firewalls,
                and 300+ users who expect everything to work. ITI-trained, RHCSA certified, and most at home in a
                terminal.
              </p>
              <div className="hero__cta">
                <a className="btn btn--solid" href="#stack">
                  See the stack <Arrow />
                </a>
                <a className="btn" href={`mailto:${EMAIL}`}>
                  Get in touch <Arrow />
                </a>
              </div>
            </div>

            <aside className="panel" aria-label="Current role at a glance">
              <div className="panel__head">
                <span>Current role</span>
                <span>01</span>
              </div>
              <dl className="panel__rows">
                <div className="panel__row">
                  <dt>Role</dt>
                  <dd>IT Specialist</dd>
                </div>
                <div className="panel__row">
                  <dt>Site</dt>
                  <dd>Seldar Holding — Hurghada City Center Mall</dd>
                </div>
                <div className="panel__row">
                  <dt>Since</dt>
                  <dd>Oct 2026</dd>
                </div>
                <div className="panel__row">
                  <dt>Estate</dt>
                  <dd>2 ESXi hosts · 5 VMs each</dd>
                </div>
                <div className="panel__row">
                  <dt>Users</dt>
                  <dd>300+ across the site</dd>
                </div>
                <div className="panel__row">
                  <dt>Backup</dt>
                  <dd>Veeam · Acronis</dd>
                </div>
                <div className="panel__row">
                  <dt>Certs</dt>
                  <dd>RHCSA · HCCDA</dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>

        <section className="section" id="stack">
          <div className="wrap">
            <Reveal className="section__head">
              <p className="section__idx">
                <span>01</span> / Stack
              </p>
              <div className="section__body">
                <h2 className="h2">The environment, drawn the way it is wired.</h2>
                <p className="lead">
                  One edge, two ESXi hosts carrying five virtual machines each, the voice and physical-security systems
                  on the floor, and two backup paths behind all of it.
                </p>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <Diagram />
            </Reveal>
          </div>
        </section>

        <section className="section" id="experience">
          <div className="wrap">
            <Reveal className="section__head">
              <p className="section__idx">
                <span>02</span> / Experience
              </p>
              <div className="section__body">
                <h2 className="h2">Production first, then the training.</h2>
              </div>
            </Reveal>

            <Reveal as="article" className="role">
              <p className="role__when">
                Oct 2026 — Present <span>Hurghada, Egypt</span>
              </p>
              <div>
                <h3 className="role__title">IT Specialist</h3>
                <p className="role__org">Seldar Holding — Hurghada City Center Mall</p>
                <ul>
                  <li>
                    Administer physical and virtual servers, user accounts and access permissions, and manage Sophos
                    firewalls: rules, web filtering and high availability.
                  </li>
                  <li>
                    Built a standby server for the telephony system: took a full Veeam backup of the original server,
                    installed ESXi on an existing host, restored the virtual machines onto it and ran the phones from it.
                  </li>
                  <li>
                    Automate Veeam Backup &amp; Replication jobs in a VMware ESXi environment — two hosts, five virtual
                    machines each — supporting 300+ users, and manage Acronis backups alongside them.
                  </li>
                  <li>
                    Install, configure and maintain network and IT infrastructure: Cisco CUCM for VoIP, wireless LAN
                    controllers, CCTV, fingerprint access control, printers and video walls.
                  </li>
                  <li>
                    Troubleshoot and resolve system, network and application issues to keep the business running and
                    downtime short.
                  </li>
                  <li>
                    Maintain system security and updates and the IT asset inventory, and work with vendors to evaluate
                    and implement solutions.
                  </li>
                </ul>
              </div>
            </Reveal>

            <Reveal as="article" className="role">
              <p className="role__when">
                Dec 2024 — Apr 2025
              </p>
              <div>
                <h3 className="role__title">Trainee — System Administration</h3>
                <p className="role__org">Information Technology Institute (ITI)</p>
                <ul>
                  <li>
                    Trained in system administration and DevOps across Red Hat Linux, Windows Server, VMware vSphere,
                    AWS, Docker, Kubernetes and Terraform.
                  </li>
                  <li>
                    Built scripting skills in Python and Bash, with hands-on work in cloud computing, infrastructure
                    automation and container orchestration.
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section" id="capabilities">
          <div className="wrap">
            <Reveal className="section__head">
              <p className="section__idx">
                <span>03</span> / Capabilities
              </p>
              <div className="section__body">
                <h2 className="h2">What is on the console.</h2>
              </div>
            </Reveal>

            <Reveal className="caps">
              <div className="caps__row">
                <p className="caps__label">Operating systems</p>
                <ul className="caps__items">
                  <li>Red Hat Enterprise Linux</li>
                  <li>Ubuntu</li>
                  <li>CentOS</li>
                  <li>Windows Server</li>
                </ul>
              </div>
              <div className="caps__row">
                <p className="caps__label">Linux administration</p>
                <ul className="caps__items">
                  <li>Users &amp; groups</li>
                  <li>Permissions</li>
                  <li>System configuration</li>
                  <li>Troubleshooting</li>
                  <li>Bash scripting</li>
                </ul>
              </div>
              <div className="caps__row">
                <p className="caps__label">Networking</p>
                <ul className="caps__items">
                  <li>TCP/IP</li>
                  <li>DNS</li>
                  <li>DHCP</li>
                  <li>VLANs</li>
                  <li>Routing</li>
                  <li>Switching</li>
                  <li>VPNs</li>
                  <li>Firewalls</li>
                </ul>
              </div>
              <div className="caps__row">
                <p className="caps__label">Virtualisation &amp; cloud</p>
                <ul className="caps__items">
                  <li>VMware vSphere</li>
                  <li>AWS — EC2, S3, VPC</li>
                  <li>Microsoft Azure</li>
                </ul>
              </div>
              <div className="caps__row">
                <p className="caps__label">Automation</p>
                <ul className="caps__items">
                  <li>Docker</li>
                  <li>Docker Compose</li>
                  <li>Kubernetes</li>
                  <li>Terraform</li>
                  <li>Ansible</li>
                  <li>Jenkins</li>
                </ul>
              </div>
              <div className="caps__row">
                <p className="caps__label">Scripting &amp; version control</p>
                <ul className="caps__items">
                  <li>Python</li>
                  <li>Bash</li>
                  <li>Git</li>
                  <li>GitHub</li>
                </ul>
              </div>
              <div className="caps__row">
                <p className="caps__label">Ways of working</p>
                <ul className="caps__items">
                  <li>Problem-solving</li>
                  <li>Teamwork</li>
                  <li>Communication</li>
                  <li>Time management</li>
                  <li>Adaptability</li>
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section" id="credentials">
          <div className="wrap">
            <Reveal className="section__head">
              <p className="section__idx">
                <span>04</span> / Credentials
              </p>
              <div className="section__body">
                <h2 className="h2">Certified, and trained on top of the job.</h2>
              </div>
            </Reveal>

            <Reveal className="certs">
              <div className="cert">
                <p className="cert__tag">Certification</p>
                <h3 className="cert__name">Red Hat Certified System Administrator</h3>
                <p className="cert__meta">RHCSA</p>
              </div>
              <div className="cert">
                <p className="cert__tag">Certification</p>
                <h3 className="cert__name">Huawei Certified Cloud Developer — Tech Essentials</h3>
                <p className="cert__meta">HCCDA</p>
              </div>
            </Reveal>

            <Reveal className="training" style={{ marginTop: '48px' }}>
              <div className="tr">
                <p className="tr__when">Aug — Sep 2024</p>
                <div>
                  <p className="tr__name">Cyber Security Summer Program</p>
                  <p className="tr__note">
                    Network security and ethical hacking, with hands-on work on Palo Alto and Fortigate firewalls.
                  </p>
                </div>
                <p className="tr__org">ITI</p>
              </div>
              <div className="tr">
                <p className="tr__when">May — Jul 2024</p>
                <div>
                  <p className="tr__name">Linux Administration Summer Program</p>
                  <p className="tr__note">
                    User and group management, permissions and troubleshooting, automated with Bash scripting.
                  </p>
                </div>
                <p className="tr__org">NTI</p>
              </div>
              <div className="tr">
                <p className="tr__when">Dec 2023 — Feb 2024</p>
                <div>
                  <p className="tr__name">IT Technical Support Summer Program</p>
                  <p className="tr__note">Hardware troubleshooting and diagnosing common OS and network issues.</p>
                </div>
                <p className="tr__org">NTI</p>
              </div>
              <div className="tr">
                <p className="tr__when">Jul — Aug 2023</p>
                <div>
                  <p className="tr__name">CCNA Summer Program</p>
                  <p className="tr__note">
                    Routing, switching and VLANs for configuring and troubleshooting network devices.
                  </p>
                </div>
                <p className="tr__org">NTI</p>
              </div>
            </Reveal>

            <Reveal className="edu" style={{ marginTop: '48px' }}>
              <p className="section__idx" style={{ paddingTop: 0 }}>
                Education
              </p>
              <div>
                <p className="edu__degree">Bachelor&rsquo;s degree in Computers and Information Technology</p>
                <p className="edu__meta">Qena University, Qena, Egypt · Oct 2020 — Jul 2024</p>
                <div className="langs">
                  <span>
                    Arabic <b>native</b>
                  </span>
                  <span>
                    English <b>intermediate</b>
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="wrap contact__grid">
            <div>
              <h2>If it runs on a server, it is worth doing properly.</h2>
              <p className="lead">
                Open to system administration work. Email is the fastest way to reach me, and the CV is one click away.
              </p>
              <div className="cvbar">
                <a className="btn btn--solid" href={CV} download>
                  <Download /> Download CV
                </a>
                <span className="cvbar__note">PDF</span>
              </div>
            </div>

            <div>
              <div className="rows">
                <a className="row" href={`mailto:${EMAIL}`}>
                  <span className="row__key">Email</span>
                  <span className="row__val">{EMAIL}</span>
                  <span className="row__arrow">
                    <Arrow />
                  </span>
                </a>
                <a className="row" href={`tel:${PHONE_HREF}`}>
                  <span className="row__key">Phone</span>
                  <span className="row__val">{PHONE_DISPLAY}</span>
                  <span className="row__arrow">
                    <Arrow />
                  </span>
                </a>
                <a className="row" href={LINKEDIN} target="_blank" rel="noopener noreferrer">
                  <span className="row__key">LinkedIn</span>
                  <span className="row__val">{LINKEDIN_LABEL}</span>
                  <span className="row__arrow">
                    <Arrow />
                  </span>
                </a>
                <div className="row">
                  <span className="row__key">Based</span>
                  <span className="row__val">Egypt</span>
                  <span className="row__arrow" aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="ftr">
        <div className="wrap ftr__in">
          <span>Ahmed Abdelkarim Fadel · System Administrator</span>
          <span>
            <a href="#top">Back to top</a>
          </span>
        </div>
      </footer>
    </>
  );
}
