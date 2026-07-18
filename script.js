function fetchProfile(){
    //fetch the username from the input field
    const username = document.getElementById('username').value;

    //fetch the userdata from github API
    fetch(`https://api.github.com/users/${username}` )
    .then(response => response.json())
    .then(data => {
        //Display user profile info
        const profileDiv = document.getElementById('profile');
        profileDiv.innerHTML = `
        <h2>${data.login}</h2>
        <img src="${data.avatar_url}"alt = "Avatar" style ="width:100px">
        <p>Name: ${data.name}</p>
        <p>Bio: ${data.bio}</p>
        <p>Followers: ${data.followers}</p>
        <p>Following: ${data.following}</p>
        <p>Public Repositories: ${data.public_repos}</p>
        `;
    
    })
    //fetch user repositories from github api
    fetch(`https://api.github.com/users/${username}/repos`)
    .then(response => response.json())
    .then(data => {
        //display user repositories
        const repoDiv = document.getElementById('repositories');
        repoDiv.innerHTML = '<h2>Repositories</h2>';
        data.forEach(repo =>{
            // create a link for each repositories
            const repolink = document.createElement('a');
            repolink.href = repo.html_url;
            repolink.textContent = repo.name;
            repolink.target ="_blank" // open link in a new tab
            repoDiv.appendChild(repolink); // appends link to repository list 
            repoDiv.appendChild(document.createElement('br')); // add a line break
        })
    })
}