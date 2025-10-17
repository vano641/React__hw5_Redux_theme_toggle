import {useSelector, useDispatch} from 'react-redux';
import './style.css';

const Toggle = () => {
    const theme = useSelector(state => state); // работает с состояникм
    const dispatch = useDispatch(); // обновляет хранилище

    const dark = () => {
        dispatch ({type: 'DARCTHEME'});
    };

    const light = () => {
        dispatch ({type: 'LIGHTTHEME'});
    };

    const themeStyle = theme ? "dark-theme" : "light-theme";

    return (
        <div>
            <h1 className={themeStyle}>Меняем тему</h1>
            <button onClick={dark}>Темная</button>
            <button onClick={light}>Светлая</button>
        </div>
    );
};
export default Toggle;
