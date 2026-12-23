// BABEL === 자바스크립트 컴파일러임.
// 사용하는 이유: 최신 JS 문법 사용 가능(nodeJS가 최신 문법을 컴파일하지 못하는 경우가 있음)
// 최신 javascript 문법을 nodeJS가 이해할 수 있는 Javascript으로 바꾸기 위함 

// express aplication 만드는 법

// const express = require("express");
// 위의 코드를 대체하는 좋은 코드
import express from "express";  // node_modules에서 express 패키지를 찾음

const PORT = 4000;

const app = express();  // express application 생성 

// [Argument] 
// req: request object, res: response object (변수명은 어떤 것이든 상관없음)
// next: 
// 아래의 형태의 함수들을 크게 통틀어서 Controller라고 한다.
// 여기서 gossipMiddleware는 next()를 하기 때문에 'middleware'이다.
const gossipMiddleware = (req, res, next) => {
    console.log(`Someone is going to: ${req.url}`);
    next();     // express가 다음 함수를 호출하도록 만들어줌
}
// 여기서 handleHome은 "finalware"이다.
const handleHome = (req, res, next) => {  
    // return res.end();   // request를 끝내는 방법. request에 대해 아무런 response를 보내지 않음
    return res.send("<h1>I luv middlewares</h1>");   // root 화면에 해당 문구가 나옴. html 형식도 가능
    // next(); // Cannot GET / 이 뜸 -> middleware가 필요함
};
const handleLogin = (req, res) => {
    // return res.send("Login");
    return res.send({message: "Login here."});  // json으로 보내기. /login 화면이 json 형태로 나옴
}

// app.use()는 global middleware를 만들 수 있게 해줌
app.use(gossipMiddleware);

// 브라우저가 request를 보냄 -> 이에 대한 response: express가 handleHome 함수로 req, res 오브젝트를 보냄
// app.get("/", handleHome);    

// express가 gossipMiddleware를 호출 -> gossipMiddleware 블락 내의 코드 실행 
// -> express가 gossipMiddleware의 next() 함수를 보고 다음 함수인 handleHome을 호출
// *** gossipMiddleware 안에 next() 함수가 없으면 handleHome을 호출하지 않음
// app.get("/", gossipMiddleware, handleHome);    // 인수: path, middleware, finalware 순이다.
app.get("/", handleHome);
app.get("/login", handleLogin);

// const handleListening = () => console.log("Server listening on port 4000");
app.listen(PORT, () => console.log(`✅ Server Listening on port https://localhost:${PORT} 🚀`));

// middleware
// middleware은 request와 response 사이에 있음
// handler === middleware