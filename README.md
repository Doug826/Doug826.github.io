# Doug Christopher

Open index.html in a browser. The site runs without a build step. It includes five case studies, a CV, a research note and three local 720p Wilmslow flyovers. The separate single-file preview uses smaller 432p versions of the same clips.

## Portrait and certificates

The portrait is embedded in index.html. The four Beckhoff certificates are in assets. Select Inspect to view a full certificate. Press Escape or click Close to return.

Move your pointer over the image to see the ASCII lens. Click to lock it and click again to release. On a keyboard, focus the image, use the arrow keys and press Enter to lock or Escape to clear. Use Ctrl+K or Command+K to jump between sections.

## Publish from Windows

1. In File Explorer, right-click the ZIP and choose Extract All. Open the extracted folder that contains index.html. Double-click index.html to preview the site locally.
2. Review assets/Doug-Christopher-CV.pdf. The public CV leaves out the phone number and the prospective collaboration and updates the Phantom result. The email address and employment history will be public.
3. Sign in as Doug826 at https://github.com/new. Choose Doug826 as owner, enter Doug826.github.io as the repository name and select Public. Leave README, licence and .gitignore unselected. Click Create repository. If the repository already exists, check its contents before changing anything.
4. In the empty repository click “uploading an existing file”. In File Explorer select all the extracted contents together, including the assets folder, and drag them onto the upload area. Do not upload the ZIP or a wrapping folder. Check that index.html is at the top level and assets contains the PDFs, images, fonts and licences.
5. Commit the files to main. In Settings > Pages, under Build and deployment, set Source to Deploy from a branch. Choose main and /(root) and click Save if offered.
6. Check Actions for a successful Pages build and deployment. Open https://doug826.github.io/ once it finishes. If the page is missing, check the branch and the position of index.html. Allow a few minutes for the first deployment.
7. Open each study, the CV and the research note. Try the theme button and a narrow browser window. Check the LinkedIn and DOI links. Future commits to main will redeploy automatically.


## Editing and credits

Edit design.css for styling and design.js for interactions. Keep the assets directory beside the HTML pages. All three videos have native controls and links to the originals on Google Drive. Test the site on a phone and review the public CV and video permissions before publishing.

Layout and motion reference by Yashiro, https://github.com/yashiro-nyx/Yashiros-Portfolio/tree/4bae9a37db3d0ebfb62c7baa8d00a379018800fd

The figures and research note come from the linked project repositories. The network is an illustration. Fonts are Inter, Instrument Serif and JetBrains Mono. Icons come from Lucide and Simple Icons. Licence files are in assets.
