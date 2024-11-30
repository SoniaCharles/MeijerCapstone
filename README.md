# What to install for project (Mac)

1. Download git. I installed homebrew in order to install git. I just had to paste this command into my terminal to install homebrew: 

    `/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"`

    After installing homebrew I used the command `brew install git`
to install git.

2. Install the .Net 8.0 SDK. Follow this link and download the version that's compatible with your machine. https://dotnet.microsoft.com/en-us/download/dotnet/8.0

    We used version 8.0. I am unsure if 9.0 will work the same.

3. Install npm onto your machine. I did this by installing node.js    

3. Clone the git repository onto your machine
4. In a terminal navigate to the folder will all the files and run npm install
# How to run the project
### Frontend
1. When in the root folder of the project you can either `npm run dev` or `npm run build` then once the build is completed `npm start`.If you get the error: Error:0308010C:digital envelope routines::unsupported. Run this command: export `NODE_OPTIONS=--openssl-legacy-provider`
### Backend
You need to navigate to the folder: Meijer_MSU_WebApi, while the frontend is running in a different terminal. From there you can run the command:
### `dotnet run`

If you get an error talking about missing nuget packages you need to run:
### `dotnet restore --force`
Then
### `dotnet run`

A lot of warnings will probably pop-up when you run the backend.




## Backend and deployment notes (GOOD INFO!!)
Here is a link to a playlist of videos that we used for a good portion of our backend, specifically videos 1, 2, 3, and 8. Video 8 explains how to deploy the app with Azure. https://www.youtube.com/watch?v=MSTYmdzlU-c&list=PLkdy7hVSP-lhutcR8rXw4M3VJ7rf1AJkK&index=1

I was only able to deploy the site using Visual Studio which is currently unavailable on Mac. When I was deploying the web app with visual studio there would be merge conflicts in hidden files. For example: when I would run the backend I would get an error in the Products.Db project. I would have to click on Products.Db in the solution explorer in Visual Studio then at the top I would click a button to show all files. This shows some hidden folders and in these folders would be a release and debug folder (i'm pretty sure that's what they were called) and in those folders there were folders called net8.0 and in those folders there would be filelistabsolute.txt files and the merge errors would be in these files. I had to go in and manually delete the git merge conflict markers in these files. I had to go into many of the .Db and .core projects. 



## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
