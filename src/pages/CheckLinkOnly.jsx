// Temporary page: it only exists so this part can be tested alone.
// It is not needed after the parts are merged.
import { useSearchParams } from "react-router-dom";
import LinkChecker from "../components/LinkChecker";

function CheckLinkOnly() {
  const [params] = useSearchParams();
  const startLink = params.get("link") || "";

  return (
    <div className="page narrow">
      <h1>Link checker</h1>
      <div className="card">
        <LinkChecker startLink={startLink} />
      </div>
    </div>
  );
}

export default CheckLinkOnly;
