
function customeRander(reactElement , mainContainer)
{
    const element = document.createElement(reactElement.type);
    element.innerHTML = reactElement.children;

    for(let key of Object.keys(reactElement.props)){
        element.setAttribute(key,reactElement.props[key]);
    }

    mainContainer.appendChild(element);
}

const reactElement = {
    type : 'a',
    props : {
        href : "https://google.com",
        target : "_blank"
    },
    children : "click me to visit google"
}

const mainContainer = document.querySelector("#root");

console.log(mainContainer);

customeRander(reactElement, mainContainer);