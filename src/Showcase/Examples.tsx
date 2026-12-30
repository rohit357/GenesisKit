import { useId, useState } from "react";
import {
  ArrowRight,
  Bell,
  Bookmark,
  Check,
  CircleCheck,
  Heart,
  Mail,
  MapPin,
  MessageSquare,
  Plus,
  RotateCcw,
  Sparkles,
  TriangleAlert
} from "lucide-react";
import {
  Alert,
  Avatar,
  Badge,
  Button,
  Card,
  Checkbox,
  Dialog,
  Input,
  RadioGroup,
  Select,
  Spinner,
  Switch,
  Tabs,
  Textarea
} from "../index";
import { people } from "./portraits";

const mountain = new URL("./fuji.svg", import.meta.url).href;

function Buttons() {
  const [saved, setSaved] = useState(false);
  const [done, setDone] = useState(false);
  const [liked, setLiked] = useState(false);
  const [loading, setLoading] = useState(false);
  return (
    <div className="kit-buttons">
      <Button onClick={() => setDone(!done)}>
        {done ? (
          <>
            <Check size={16} /> Done
          </>
        ) : (
          <>
            Continue <ArrowRight size={16} />
          </>
        )}
      </Button>
      <Button variant="secondary" aria-pressed={saved} onClick={() => setSaved(!saved)}>
        <Bookmark size={16} fill={saved ? "currentColor" : "none"} />
        {saved ? "Saved" : "Save"}
      </Button>
      <Button
        variant="soft"
        loading={loading}
        onClick={() => {
          setLoading(true);
          window.setTimeout(() => setLoading(false), 1400);
        }}
      >
        {!loading && <Sparkles size={16} />} {loading ? "Working" : "Generate"}
      </Button>
      <Button variant="ghost" aria-pressed={liked} onClick={() => setLiked(!liked)}>
        <Heart className="kit-heart" size={17} fill={liked ? "currentColor" : "none"} />
        {liked ? "Liked" : "Like"}
      </Button>
    </div>
  );
}

function TravelCard() {
  const [saved, setSaved] = useState(false);
  return (
    <Card className="kit-travel" padding="sm">
      <div className="kit-picture">
        <img src={mountain} alt="Mount Fuji above a lake at sunset" />
      </div>
      <div className="kit-destination">
        <div>
          <strong>Mount Fuji</strong>
          <span>
            <MapPin size={13} /> Yamanashi, Japan
          </span>
        </div>
        <button
          type="button"
          className="kit-icon"
          aria-label="Save destination"
          aria-pressed={saved}
          onClick={() => setSaved(!saved)}
        >
          <Heart className="kit-heart" size={19} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>
    </Card>
  );
}

function Preferences() {
  return (
    <div className="kit-preferences">
      <Switch
        defaultChecked
        label={
          <>
            <Bell size={17} /> Push notifications
          </>
        }
      />
      <Switch
        label={
          <>
            <Mail size={17} /> Email updates
          </>
        }
      />
      <Switch
        defaultChecked
        label={
          <>
            <MessageSquare size={17} /> Messages
          </>
        }
      />
    </div>
  );
}

function Team() {
  const [square, setSquare] = useState(false);
  return (
    <div className="kit-team">
      <div className="kit-row">
        {people.map((person, i) => (
          <Avatar
            key={person.name}
            {...person}
            size="lg"
            shape={square ? "square" : "circle"}
            status={i === 1 ? "away" : i === 3 ? "offline" : "online"}
          />
        ))}
      </div>
      <Button variant="link" size="sm" onClick={() => setSquare(!square)}>
        Switch to {square ? "circles" : "squares"}
      </Button>
    </div>
  );
}

const periods = [
  {
    label: "Day",
    visits: "1,284",
    line: "M0 48 19 42 34 46 49 27 69 34 85 26 98 30 119 15 136 23 164 22 182 30 201 16 214 19 240 4"
  },
  {
    label: "Week",
    visits: "8,507",
    line: "M0 52 23 32 38 39 62 19 81 24 97 10 119 27 136 35 164 15 182 28 201 22 219 28 240 8"
  },
  {
    label: "Month",
    visits: "32,416",
    line: "M0 42 19 37 34 48 54 33 69 38 85 32 98 39 119 24 136 30 164 11 182 21 201 11 214 13 240 3"
  }
];

function Traffic() {
  const fillId = useId();
  return (
    <Tabs
      variant="pills"
      className="kit-traffic"
      items={periods.map(({ label, visits, line }) => ({
        value: label,
        label,
        content: (
          <>
            <div className="kit-number">
              {visits}
              <span>visitors</span>
            </div>
            <svg aria-hidden="true" viewBox="0 0 240 60" preserveAspectRatio="none">
              <defs>
                <linearGradient id={fillId} x2="0" y2="1">
                  <stop stopColor="currentColor" stopOpacity=".22" />
                  <stop offset="1" stopColor="currentColor" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d={line + " V60 H0Z"} fill={`url(#${fillId})`} />
              <path
                className="kit-line"
                pathLength="1"
                d={line}
                fill="none"
                stroke="currentColor"
                strokeWidth="2.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </>
        )
      }))}
    />
  );
}

function Badges() {
  return (
    <div className="kit-badges">
      <Badge variant="success" dot>
        Active
      </Badge>
      <Badge variant="warning" dot>
        Pending
      </Badge>
      <Badge variant="danger" dot>
        Failed
      </Badge>
      <Badge variant="info">
        <Sparkles size={13} /> Pro
      </Badge>
      <Badge>Draft</Badge>
      <Badge variant="info" outline>
        Beta
      </Badge>
    </div>
  );
}

function Notices() {
  const [visible, setVisible] = useState(true);
  return (
    <div className="kit-stack kit-notices">
      {visible ? (
        <Alert
          status="success"
          icon={<CircleCheck size={16} />}
          dismissible
          onDismiss={() => setVisible(false)}
        >
          Changes saved
        </Alert>
      ) : (
        <Button size="sm" variant="ghost" onClick={() => setVisible(true)}>
          <RotateCcw size={14} /> Replay
        </Button>
      )}
      <Alert status="warning" icon={<TriangleAlert size={16} />}>
        Storage is almost full
      </Alert>
    </div>
  );
}

function Checklist() {
  const [items, setItems] = useState([true, false, false]);
  const all = items.every(Boolean);
  return (
    <div className="kit-stack">
      <Checkbox
        label="All permissions"
        checked={all}
        indeterminate={!all && items.some(Boolean)}
        onChange={() => setItems(items.map(() => !all))}
      />
      {["Read files", "Edit files", "Invite members"].map((label, index) => (
        <Checkbox
          key={label}
          label={label}
          checked={items[index]}
          onChange={() => setItems(items.map((item, i) => (i === index ? !item : item)))}
        />
      ))}
    </div>
  );
}

function Invite({ container }: { container: Element | null }) {
  const [open, setOpen] = useState(false);
  const [guest, setGuest] = useState("");
  const id = useId();
  return (
    <div className="kit-stack">
      <Button onClick={() => setOpen(true)}>
        <Plus size={16} /> Add member
      </Button>
      {guest && (
        <Alert status="success" dismissible onDismiss={() => setGuest("")}>
          {guest} added to the team
        </Alert>
      )}
      <Dialog
        container={container}
        open={open}
        size="sm"
        title="Add a member"
        description="Preview a new teammate in this demo."
        onClose={() => setOpen(false)}
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" form={id}>
              Add member
            </Button>
          </>
        }
      >
        <form
          id={id}
          onSubmit={(e) => {
            e.preventDefault();
            setGuest(String(new FormData(e.currentTarget).get("member")).trim());
            setOpen(false);
          }}
        >
          <Input
            name="member"
            label="Name"
            placeholder="Mia Lee"
            required
            pattern=".*\S.*"
            maxLength={60}
          />
        </form>
      </Dialog>
    </div>
  );
}

function Note() {
  const [note, setNote] = useState("");
  return (
    <Textarea
      fullWidth
      label="Message"
      placeholder="Write a message…"
      rows={3}
      maxLength={180}
      value={note}
      onChange={(e) => setNote(e.target.value)}
      description={`${note.length} / 180`}
    />
  );
}

function Loaders() {
  return (
    <div className="kit-row" style={{ gap: "2rem" }}>
      <Spinner size="sm" />
      <Spinner />
      <Spinner size="lg" />
    </div>
  );
}

export const examples = [
  {
    name: "Button",
    category: "Actions",
    Demo: Buttons,
    code: '<>\n  <Button>Continue</Button>\n  <Button variant="secondary">Save</Button>\n  <Button variant="soft">Generate</Button>\n  <Button variant="ghost">Like</Button>\n</>'
  },
  {
    name: "Card",
    category: "Display",
    Demo: TravelCard,
    code: '<Card title="Mount Fuji" description="Yamanashi, Japan">\n  A weekend by the lake.\n</Card>'
  },
  {
    name: "Switch",
    category: "Forms",
    Demo: Preferences,
    code: '<Switch label="Push notifications" defaultChecked />'
  },
  {
    name: "Avatar",
    category: "Display",
    Demo: Team,
    code: '<Avatar name="Mia Lee" size="lg" status="online" />'
  },
  {
    name: "Tabs",
    category: "Navigation",
    Demo: Traffic,
    code: '<Tabs variant="pills" items={[\n  { value: "day", label: "Day", content: "1,284 visitors" },\n  { value: "week", label: "Week", content: "8,507 visitors" }\n]} />'
  },
  {
    name: "Badge",
    category: "Display",
    Demo: Badges,
    code: '<Badge variant="success" dot>Active</Badge>'
  },
  {
    name: "Input",
    category: "Forms",
    Demo: () => (
      <Input
        fullWidth
        label="Email address"
        type="email"
        startIcon={<Mail size={16} />}
        placeholder="you@example.com"
        description="Use your work email."
      />
    ),
    code: '<Input label="Email address" type="email" placeholder="you@example.com" />'
  },
  {
    name: "Alert",
    category: "Feedback",
    Demo: Notices,
    code: '<Alert status="success">Changes saved</Alert>'
  },
  {
    name: "Checkbox",
    category: "Forms",
    Demo: Checklist,
    code: '<Checkbox defaultChecked label="Read files" />'
  },
  {
    name: "Select",
    category: "Forms",
    Demo: () => (
      <Select fullWidth label="Destination" placeholder="Choose a destination">
        <option>Kyoto</option>
        <option>Osaka</option>
        <option>Tokyo</option>
      </Select>
    ),
    code: '<Select label="Destination" placeholder="Choose a city">\n  <option>Kyoto</option>\n  <option>Tokyo</option>\n</Select>'
  },
  {
    name: "Dialog",
    category: "Feedback",
    Demo: Invite,
    code: '<Dialog open={open} onClose={() => setOpen(false)} title="Add a member">\n  Invite a teammate to this project.\n</Dialog>'
  },
  {
    name: "RadioGroup",
    category: "Forms",
    Demo: () => (
      <RadioGroup
        label="Project visibility"
        defaultValue="team"
        options={[
          { label: "Public", value: "public" },
          { label: "Team only", value: "team" },
          { label: "Private", value: "private" }
        ]}
      />
    ),
    code: '<RadioGroup label="Visibility" defaultValue="team" options={[\n  { label: "Public", value: "public" },\n  { label: "Team only", value: "team" }\n]} />'
  },
  {
    name: "Textarea",
    category: "Forms",
    Demo: Note,
    code: '<Textarea label="Message" rows={3} placeholder="Write a message…" />'
  },
  {
    name: "Spinner",
    category: "Feedback",
    Demo: Loaders,
    code: '<Spinner size="lg" label="Loading results" />'
  }
];

export function snippet({ name, code }: (typeof examples)[number]) {
  const dialog = name === "Dialog";
  return [
    dialog && 'import { useState } from "react";',
    `import { ${name}${dialog ? ", Button" : ""} } from "genesiskit";`,
    'import "genesiskit/styles.css";',
    "\nexport function Example() {",
    dialog && "  const [open, setOpen] = useState(false);",
    "  return (",
    dialog && "    <>\n      <Button onClick={() => setOpen(true)}>Add member</Button>",
    code
      .split("\n")
      .map((line) => (dialog ? "      " : "    ") + line)
      .join("\n"),
    dialog && "    </>",
    "  );\n}"
  ]
    .filter(Boolean)
    .join("\n");
}
