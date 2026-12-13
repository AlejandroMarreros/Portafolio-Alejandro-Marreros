import CardNav from "../../ui/CardNav/CardNav";
import logoCapibara from "../../../assets/logoCapibaraNeondoble.svg";
import "./Navbar.css";

import { defaultNavbarItems } from "./navbarDefaults";

const Navbar = ({ data }) => {
  const items = Array.isArray(data?.items) ? data.items : defaultNavbarItems();
  return (
    <CardNav
      items={items}
      baseColor="#fff"
      menuColor="#000"
      buttonBgColor="#111"
      buttonTextColor="#fff"
      logoUrl={data?.logo || logoCapibara}
    />
  );
};

export default Navbar;
