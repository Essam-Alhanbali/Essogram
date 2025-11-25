import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

app.use(express.static("public"));
app.use(bodyParser.urlencoded());

let username;
let password;
let posts = [];
let creatingPost = false;
let postContentBeforeEdit = "";

function deletePost(id) {
	const postID = id;
	posts = posts.filter(post => post.id !== postID);
}

app.get("/", (req, res) => {
	res.render("login.ejs", {
		posts: posts,
		username: username,
		password: password
		});
});


app.post("/submit", (req, res) => {
  username = req.body["username"];
  password = req.body["password"];
  if (username  && password )
    res.redirect("/feed");
  else 
    res.redirect("/login-failed");
});

app.get("/login-failed", (req, res) => {
  res.render("login_failed.ejs")
});

app.get("/feed", (req, res) => {
    res.render("feed.ejs", {
        posts: posts,
        username: username,
        password: password
    })
})

app.get("/account", (req, res) => {
  res.render("account.ejs", {
    posts: posts,
    username: username,
    password: password,
  });
});

app.get("/create-post", (req, res) => {
  creatingPost = true;

  res.render("account.ejs", {
    creatingPost: creatingPost,
    username: username,
    password: password,
	postContentBeforeEdit: postContentBeforeEdit
  });

  postContentBeforeEdit = "";
});

let IDcnt = 0;
app.post("/publish-post", (req, res) => {
	IDcnt++;
    let postContent = req.body["post-caption"]
	let newPost = {
		id: IDcnt,
		content: postContent
	}
    posts.push(newPost)
    res.redirect("/feed");
});

app.get("/help", (req, res) => {
	res.render("help.ejs", {
      posts: posts,
      username: username,
      password: password
    });
});

app.get("/about", (req, res) => {
	res.render("about.ejs", {
      posts: posts,
      username: username,
      password: password
    });
});

app.get("/login", (req, res) => {
	res.render("login.ejs", {
      posts: posts,
      username: username,
      password: password
    });
});

app.post("/delete-post/:id", (req, res) => {
	deletePost(parseInt(req.params.id));	
	res.redirect("/feed");
});

app.post("/edit-post/:id", (req, res) => {
	const postID = parseInt(req.params.id);
	postContentBeforeEdit = posts.find(p => p.id === postID).content;
	deletePost(postID);	
	res.redirect("/create-post");
});

app.listen(port, () => {
	console.log("listening on port: " + port);
});
