// First part of the exercise
import React from 'react';
import ReactDOM from 'react-dom/client';

function App() {
    return <h1>Hola meundo en React!</h1>
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
<React.StrictMode>
    <App />
</React.StrictMode>
);



// Second part of the exercise
// import React from 'react';
// import ReactDOM from 'react-dom/client';

// function Profile() {
//     return (
//         <img
//             src="https://i.imgur.com/MK3eW3As.jpg"
//             alt="Katherine Johnson"
//         />
//     );  
// }

// export default function Galery() {
//     return (
//         <section>
//             <h1>Grandes científicos</h1>
//             <Profile />
//             <Profile />
//             <Profile />
//         </section>
//     );
// }

// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(
// <React.StrictMode>
//     <Galery />
// </React.StrictMode>
// );

