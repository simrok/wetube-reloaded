// BABEL === 자바스크립트 컴파일러임.
// 사용하는 이유: 최신 JS 문법 사용 가능(nodeJS가 최신 문법을 컴파일하지 못하는 경우가 있음)
// 최신 javascript 문법을 nodeJS가 이해할 수 있는 Javascript으로 바꾸기 위함 

// express aplication 만드는 법

// const express = require("express");
// 아래의 코드: 위의 코드를 대체하는 좋은 코드
import express from "express";  // node_modules에서 express 패키지를 찾음
import morgan from "morgan";    // node.js 용 request logger middleware임. npm i morgan

const PORT = 4000;

const app = express();  // express application 생성 
// morgan? middleware를 return 해줌. 일반 middleware보다 정교해서 대신 사용함. 
// HTTP Method, path, status code(ex. 304) 등의 정보를 가지고 있음
// moragan()함수는 5개의 옵션이 있음("dev", combined, short, tiny 등)
const logger = morgan("dev");

// [Argument]: express로부터 받음
// req: request object, res: response object (변수명은 어떤 것이든 상관없음)
// next: 
// 아래의 형태의 함수들을 크게 통틀어서 Controller라고 한다.
// 여기서 gossipMiddleware는 next()를 하기 때문에 'middleware'이다.
// middleware란? request와 response 사이에 있음
// handler === middleware
// next()로 넘기거나 res.send() 등으로 응답하거나, 둘 중 하나는 해야함. 둘 다 안하면 브라우저가 계속 로딩 상태로 멈춤
const handleHome = (req, res, next) => {
    // HTTP Method: GET, POST, PUT 등. req.method를 하면 GET, POST와 같은 값을 얻을 수 있다.
    // route === url이다. req.path를 하면 /로 시작하는 route(url)을 얻을 수 있다.
    console.log(`${req.method} ${req.url}`);    // 예시: GET /login
    next();     // express가 다음 함수를 호출하도록 만들어줌
}
const privateMiddleware = (req, res, next) => {
    const url = req.url;
    if(url === "/protected") {
        return res.send("<h1>Not Allowed</h1>");
    }
    next();
}
// 여기서 handleHome은 "finalware"이다.
// *** 관습적으로, 응답을 해주는 마지막 controller에는 next를 안쓴다.(필요가 없기 때문에 안씀)
const home = (req, res, next) => {  
    // return res.end();   // request를 끝내는 방법. request에 대해 아무런 response를 보내지 않음
    return res.send("<h1>I luv middlewares</h1>");   // root 화면에 해당 문구가 나옴. html 형식도 가능
    // next(); // Cannot GET / 이 뜸 -> middleware가 필요함
};
const login = (req, res) => {
    // return res.send("Login");
    return res.send({message: "Login here."});  // json 형태로 보내기. /login 화면이 json 형태로 나옴
}

// 1. app.use() => app.get()
// app.use()는 global middleware라고 불림. 모든 요청에 실행됨(주소를 안 적었기 때문에 없는 주소까지 어떤 요청이 와도 실행됨)
//app.use(logger);
//app.use(privateMiddleware);
app.use(logger);
// express가 gossipMiddleware를 호출 -> gossipMiddleware 블락 내의 코드 실행 
// -> express가 gossipMiddleware의 next() 함수를 보고 다음 함수인 handleHome을 호출
// *** gossipMiddleware 안에 next() 함수가 없으면 handleHome을 호출하지 않음
// const gossipMiddleware = (req, res) => next();
// app.get("/", gossipMiddleware, handleHome);    // 인수: path, middleware(**여러 개** 가능), finalware 순이다.
// app.get("/", methodLogger, routerLogger, handleHome);    // middleware 인수는 여러 개 가능한 예시. 첫 번째 미들웨어부터 호출함.
// app.get("/", handleHome) 앞에 app.use(gossipMiddleware);를 적으면(순서중요) 위와 같은 코드임

// 브라우저가 request를 보냄 -> 이에 대한 response: express가 handleHome 함수로 req, res 오브젝트를 보냄
app.get("/", home);           // app.get(주소, controller): Get 요청이면서 주소도 맞을 때만 실행됨
// controller란? 전달받은 request를 처리하고 response를 전달하기 위한 콜백함수임
app.get("/login", login);     //  GET 요청이란? 브라우저 주소창에 주소를 치고 들어가는 것

// const handleListening = () => console.log("Server listening on port 4000");
// app.listen(요청을 기다릴 포트 번호, 콜백함수): 서버를 실제로 켜는 코드. 서버가 켜질 때 콜백 함수가 '한 번' 실행됨.
app.listen(PORT, () => console.log(`✅ Server Listening on port http://localhost:${PORT} 🚀`));

// 🔥중요한 것
// app.get("/", home); > app.use(methodLogger, routerLogger); > app.get("/login", login); 이런 순서로 작성하면
// middleware가 login에만 적용되고, home에는 적용 안됨