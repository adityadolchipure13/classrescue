import Icon from "./Icon.js";

/** The coloured band at the top of each inside page. */
export default function PageTitle({ colour, icon, title, children }) {
  return (
    <div className={`page-title ${colour}`}>
      <div className="wrap">
        <Icon name={icon} />
        <div>
          <h1>{title}</h1>
          <p>{children}</p>
        </div>
      </div>
    </div>
  );
}
