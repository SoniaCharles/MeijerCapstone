# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Backend
Here is a link to a playlist of videos that we used for a good portion of our backend, specifically videos 1, 2, 3, and 8. Video 8 explains how to deploy the app with Azure. https://www.youtube.com/watch?v=MSTYmdzlU-c&list=PLkdy7hVSP-lhutcR8rXw4M3VJ7rf1AJkK&index=1

I was only able to deploy the site using Visual Studio which is currently unavailable on Mac. When I was deploying the web app with visual studio there would be merge conflicts in hidden files. For example: when I would run the backend I would get an error in the Products.Db project. I would have to click on Products.Db in the solution explorer in Visual Studio then at the top I would click a button to show all files. This shows some hidden folders and in these folders would be a release and debug folder (i'm pretty sure that's what they were called) and in those folders there were folders called net8.0 and in those folders there would be filelistabsolute.txt files and the merge errors would be in these files. I had to go in and manually delete the git merge conflict markers in these files. I had to go into many of the .Db and .core projects. 

# How to run the backend
You need to navigate to the folder: Meijer_MSU_WebApi. From there you can run the command:
### `dotnet run`

If you get an error talking about missing nuget packages you need to run:
### `dotnet restore --force`
Then
### `dotnet run`

A lot of warnings will probably pop-up when you run the backend.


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
