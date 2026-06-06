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

function addPost(post) {
	return new Promise((resolve, reject) => {
		setTimeout(() => {
			posts = [...posts, post]

			let err = false
			if (!err) return resolve()
			reject('There is something wrong')

		}, 2000)
	})
}

async function init() {
	await addPost({title: 'Post Three', body: 'This is post three'})
	await addPost({title: 'Post Four', body: 'This is post four'})
	await addPost({title: 'Post Five', body: 'This is post five'})
	getPosts()
}

init()