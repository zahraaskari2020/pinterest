import './leftBar.css';

const LeftBar = () =>{
    return (
        <div className='leftBar'>
            <div className="menuIcons">
                <a className= "menuIcon" href=''>
                    <img className="logo" src='/general/logo.png' alt='' /> 
                </a>
                <a className= "menuIcon" href=''>
                    <img src='/general/home.svg' alt='' /> 
                </a>
                <a className= "menuIcon" href=''>
                    <img src='/general/create.svg' alt='' /> 
                </a>
                <a className= "menuIcon" href=''>
                    <img src='/general/updates.svg' alt='' /> 
                </a>
                <a className= "menuIcon" href=''>
                    <img src='/general/messages.svg' alt='' /> 
                </a>
            </div>
            <a  className= "menuIcon" href=''>
                <img src='/general/messages.svg' alt='' /> 
            </a>
        </div>
    )
}
export default LeftBar