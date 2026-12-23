import { useInView } from "../../hooks/useInView";
import "./SectionHeading.css";

type SectionHeadingProps = {
  title: string;
};

/** Section title followed by a horizontal rule that reveals itself when scrolled into view. */
export default function SectionHeading({ title }: SectionHeadingProps) {
  const [lineRef, inView] = useInView<HTMLDivElement>();

  return (
    <div className="section-heading">
      <span className="section-heading-title">{title}</span>
      <div ref={lineRef} className={`section-heading-line${inView ? " animate" : ""}`} />
    </div>
  );
}
