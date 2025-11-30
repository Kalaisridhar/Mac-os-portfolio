// External Dependencies:
import dayjs from "dayjs";

// Internal Dependencies:
import { navIcons, navLinks } from "#constants";

function Navbar() {
    return (
        <nav>
            <div>
                <img src="/images/logo.svg" alt="Logo" />

                <ul>
                    {navLinks.map(({id, name}) => (
                        <li key={id}>{name}</li>
                    ))}
                </ul>
            </div>
            <div>
                <ul>
                    {navIcons.map(({id,img}) => (
                        <li key={id}>
                            <img src={img} className="icon-hover" alt={`icon-${id}`} />
                        </li>
                    ))}
                </ul>

                <time>{dayjs().format("ddd D MMM h:mm A")}</time>
            </div>
        </nav>
    )
}

export default Navbar;