import { useEffect, useState } from "react";

const readTime = () =>
  new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Karachi", hour: "numeric", minute: "2-digit" }).format(new Date());

/** The time where I am, so visitors know when to expect a reply. */
const LocalTime = () => {
  const [time, setTime] = useState(readTime);
  useEffect(() => {
    const timer = setInterval(() => setTime(readTime()), 10_000);
    return () => clearInterval(timer);
  }, []);
  return <span className="whitespace-nowrap tabular-nums">{time}</span>;
};

export default LocalTime;
