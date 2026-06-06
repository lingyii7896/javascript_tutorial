let posts = [
	{title: 'Post One', body: 'This is post one'},
	{title: 'Post Two', body: 'This is post two'}
]

function getPosts() {
	setTimeout(() => {
		let output = ''
		posts.forEach(el => {
			output += `<li>${el.title},  ${el.body}</li>`
		})
		document.body.innerHTML = `<ul>${output}</ul>`
	}, 1000)
}

function addPost(post, callback) {
	setTimeout(() => {
		posts = [...posts, post]
		callback.call()
	}, 2000)
}

addPost({title: 'Post Three', body: 'This is post three'}, getPosts)