//17.1 git()
//git=use to for version control ieif there is some mistake then we can easy go to old version
//use= easy to work with multiple team member. easy to see the task history of each members.

//17.2 github
//use = to store the backup
//other software like github= gitlab,bitbucket
//host paltform

//command
//17.1.1 initial code needed
//git -v//note: check the git version
//git config --global --list //note:show the list of username,email,default branch
//git config --global user.name "Bishakha Tuladhar"
//git config --global user.email "bishakhatuladhar@gmail.com"
//git config --global init.defaultbranch "main" //
//git init //initalize an empty local repo

//17.1.2 frequently use code
//git status
//git add <file_path> //git add 1.variable.js
//git commit -m "commit_message"//git commit -m "js variable"//send the code from staging area to local repo not sure
//git add .  //add all
//git branch //yo branch ma chu bhanneko
//git branch <branch_name>//git branch test// create new local branch
//git switch hotfix/bug//switch another branch
//git checkout <branch_name> //or git switch <branch_name>//switch between branch
//git checkout -b <branch_name>//if there is no branch then it will create branch and switch branch
//git merge <branch_name>

//17.1.3 not frequently use code
//git log //shows the history

//17.1 Branch
//wd(working directory)=> staging area=> local repo

//17.1 github
//git history host garne platform ho
//use=backup rakhne thau
//git remote add origin <origin_repo_url>
//git remote -v
//git remote add origin https://github.com/Bishakha123/git_basics.git
//git push origin main
//git remote remove origin //connection remove garne

//git pull origin  <branch_name>//remote ko changes haru local ma lyaucha //fetch +merge

//git fetch origin //working directory ma direct layaudaina
//origin/main pointer remote ko main branch pointer ho.
//

//git diff branch_a branch_b
//git log --oneline
//git log --help
//git diff branch_a branch_b

//git branch -d <branch_name>//note:delete the branch

//PR=>pull request
//MR->merge request//yautai ho.
//yauta branch_a production ma rakhna
//comment test ,reject garna milcha

//changes from login
