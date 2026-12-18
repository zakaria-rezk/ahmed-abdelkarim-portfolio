'use client';

import { useEffect, useRef, useState } from 'react';

/* One node in the topology. Text block is vertically centred in the box. */
function Node({ x, y, w, h, kicker, title, sub, variant, d }) {
  const top = y + (h - 42) / 2;
  return (
    <g
      className={`dg-node${variant ? ` dg-node--${variant}` : ''}`}
      data-d={d}
      tabIndex={0}
      role="group"
      aria-label={`${kicker}: ${title}. ${sub}`}
    >
      <rect className="dg-box" x={x} y={y} width={w} height={h} rx="2" />
      <text className="dg-kicker" x={x + 14} y={top + 9}>
        {kicker}
      </text>
      <text className="dg-title" x={x + 14} y={top + 28}>
        {title}
      </text>
      <text className="dg-sub" x={x + 14} y={top + 44}>
        {sub}
      </text>
    </g>
  );
}

function Edge({ d, dash, delay, label, lx, ly, anchor }) {
  return (
    <g>
      <path className={`dg-edge${dash ? ' dg-edge--backup' : ''}`} d={d} data-d={delay} />
      {label ? (
        <text className="dg-edge__label" x={lx} y={ly} textAnchor={anchor || 'start'} data-d={delay}>
          {label}
        </text>
      ) : null}
    </g>
  );
}

export default function Diagram() {
  const ref = useRef(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setLive(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setLive(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.22 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className={`dg ${live ? 'is-live' : ''}`} ref={ref}>
      <div className="dg__legend" aria-hidden="true">
        <span>
          <i /> network path
        </span>
        <span>
          <i className="dash" /> backup path
        </span>
      </div>

      {/* ---------- desktop ---------- */}
      <svg
        className="dg__desktop"
        viewBox="0 0 1120 600"
        role="img"
        aria-label="Topology of the environment Ahmed administers: an internet edge into a Sophos firewall, then VMware ESXi with two hosts of five virtual machines each, Active Directory, Cisco CUCM for voice, wireless controllers, CCTV and fingerprint access control, Veeam and Acronis backups behind it, serving 300+ users."
      >
        <g className="dg-wan" data-d="0">
          <rect className="dg-box" x="500" y="8" width="120" height="34" rx="2" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.14)" />
          <text className="dg-kicker" x="560" y="29" textAnchor="middle" style={{ letterSpacing: '0.22em' }}>
            WAN
          </text>
        </g>

        <Node x={280} y={84} w={560} h={62} kicker="EDGE" title="Sophos Firewall" sub="rules · web filtering · high availability" d={1} />
        <Node x={40} y={212} w={280} h={104} kicker="VIRTUALISATION" title="VMware ESXi" sub="2 hosts · 5 VMs each" d={2} />
        <Node x={352} y={212} w={240} h={104} kicker="VOICE" title="Cisco CUCM" sub="VoIP · standby server" d={3} />
        <Node x={624} y={212} w={280} h={104} kicker="SITE SYSTEMS" title="WLC · CCTV · Access" sub="wireless · cameras · fingerprint" d={4} />
        <Node x={40} y={364} w={200} h={76} kicker="DIRECTORY" title="Active Directory" sub="accounts · permissions" d={5} />
        <Node x={272} y={364} w={280} h={76} kicker="BACKUP" title="Veeam Backup &amp; Replication" sub="automated jobs" d={6} />
        <Node x={584} y={364} w={200} h={76} kicker="BACKUP" title="Acronis" sub="backups, managed" d={7} />
        <Node x={40} y={492} w={1040} h={64} kicker="SERVED" title="300+ users" sub="endpoints · printers · video walls" variant="ghost" d={11} />

        <Edge d="M560 42 V84" delay={1} />
        <Edge d="M180 146 V212" delay={2} />
        <Edge d="M472 146 V212" delay={2} />
        <Edge d="M764 146 V212" delay={2} />
        <Edge d="M140 316 V364" delay={5} />
        <Edge d="M300 316 L360 364" dash delay={6} label="automated jobs" lx={196} ly={350} />
        <Edge d="M440 316 V364" dash delay={6} label="full backup" lx={450} ly={344} />
        <Edge d="M552 402 H584" dash delay={7} />
        <Edge d="M560 440 V492" delay={8} />
        <Edge d="M764 316 V492" delay={8} />
      </svg>

      {/* ---------- mobile ---------- */}
      <svg
        className="dg__mobile"
        viewBox="0 0 360 812"
        role="img"
        aria-label="The same stack read top down: internet edge, Sophos firewall, VMware ESXi with two hosts, Active Directory, Cisco CUCM, wireless and physical security, Veeam and Acronis backups, serving 300+ users."
      >
        <g className="dg-wan" data-d="0">
          <rect className="dg-box" x="120" y="4" width="120" height="30" rx="2" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.14)" />
          <text className="dg-kicker" x="180" y="23" textAnchor="middle" style={{ letterSpacing: '0.22em' }}>
            WAN
          </text>
        </g>

        <Node x={16} y={60} w={328} h={60} kicker="EDGE" title="Sophos Firewall" sub="rules · web filtering · HA" d={1} />
        <Node x={16} y={146} w={328} h={76} kicker="VIRTUALISATION" title="VMware ESXi" sub="2 hosts · 5 VMs each" d={2} />
        <Node x={16} y={248} w={328} h={64} kicker="DIRECTORY" title="Active Directory" sub="accounts · permissions" d={3} />
        <Node x={16} y={338} w={328} h={64} kicker="VOICE" title="Cisco CUCM" sub="VoIP · standby server" d={4} />
        <Node x={16} y={428} w={328} h={64} kicker="SITE SYSTEMS" title="WLC · CCTV · Access" sub="wireless · cameras · fingerprint" d={5} />
        <Node x={16} y={518} w={328} h={64} kicker="BACKUP" title="Veeam Backup &amp; Replication" sub="automated jobs" d={6} />
        <Node x={16} y={608} w={328} h={60} kicker="BACKUP" title="Acronis" sub="backups, managed" d={7} />
        <Node x={16} y={726} w={328} h={64} kicker="SERVED" title="300+ users" sub="endpoints · printers · video walls" variant="ghost" d={11} />

        <Edge d="M180 34 V60" delay={1} />
        <Edge d="M180 120 V146" delay={2} />
        <Edge d="M180 222 V248" delay={3} />
        <Edge d="M180 312 V338" delay={4} />
        <Edge d="M180 402 V428" delay={5} />
        <Edge d="M180 492 V518" dash delay={6} label="backup path" lx={190} ly={508} />
        <Edge d="M180 582 V608" dash delay={7} />
      </svg>

      <p className="dg__caption">
        Every box here is a system I work on. The amber lines are the backup path: automated Veeam jobs from the hosts, a
        full backup of the telephony server, and Acronis managed alongside.
      </p>

      <div className="dg__alt">
        <dl>
          <div>
            <dt>Edge</dt>
            <dd>Sophos firewall: rules, web filtering and high availability.</dd>
          </div>
          <div>
            <dt>Virtualisation</dt>
            <dd>VMware ESXi, two hosts carrying five virtual machines each.</dd>
          </div>
          <div>
            <dt>Directory</dt>
            <dd>Active Directory: user accounts and access permissions.</dd>
          </div>
          <div>
            <dt>Voice</dt>
            <dd>Cisco CUCM, with a standby server restored from a full Veeam backup.</dd>
          </div>
          <div>
            <dt>Site systems</dt>
            <dd>Wireless LAN controllers, CCTV, fingerprint access control, printers and video walls.</dd>
          </div>
          <div>
            <dt>Data protection</dt>
            <dd>Automated Veeam Backup &amp; Replication jobs, plus Acronis backups.</dd>
          </div>
          <div>
            <dt>Served</dt>
            <dd>300+ users across the site.</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
