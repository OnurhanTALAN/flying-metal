import SurfaceInfo from "../SurfaceInfo/SurfaceInfo";
import { useParams } from "react-router-dom";
import { controlSurfaces } from "../../utils/controlSurfaces";

const SurfaceInfoWrapper = () => {
    const {surface} = useParams();
    const surfaceInfo = controlSurfaces.cards.find(s => s.link === surface);

    return (
        <SurfaceInfo surface={surfaceInfo} />
    );
}
export default SurfaceInfoWrapper;