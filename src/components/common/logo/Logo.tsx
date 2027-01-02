import LogoIcon from "./LogoIcon";
import LogoText from "./LogoText";

const Logo  = () =>{
    return(
        <div className="flex items-center gap-2.5">
            <LogoIcon />
            <LogoText />
        </div>
    );
}

export default Logo;