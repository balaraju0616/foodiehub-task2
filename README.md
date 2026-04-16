# FoodieHub - Task 2 

## Project Overview

In this task, I recreated my previous FoodieHub website using a templating engine and build process instead of plain HTML.

## Tech Stack Used

* Templating Engine: Nunjucks
* Bundler/Tool: Vite

## Folder Structure

* src/templates → all .njk template files
* src/assets → images and other files
* dist → final generated HTML files

## Steps I Followed

First, I created a layout file (layout.njk) for common parts like navbar and footer.
Then I created separate pages like index.njk, about.njk, and contact.njk using that layout.
After that, I wrote a custom build script (build.js) to convert .njk files into HTML.
Finally, I generated the output inside the dist folder.

## How to Run the Project

### Install dependencies:

npm install

### Run development server:

npm run dev

### Build the project:

npm run build

### Open output:

Open files from dist folder in browser

## Challenges I Faced

I had issues with Nunjucks plugin and build errors, so I solved it by creating my own build script.
I also faced image path issues and fixed them using correct relative paths.

## Time Taken

Around 2 hours

## What I Learned

I learned how templating engines work and how to reuse layouts.
I also understood how build tools generate final output and how folder structure is important.
