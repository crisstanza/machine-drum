@ECHO OFF
cls && cd /d "%~dp0"

start git-bash.exe -c "../.bash showDependencies ; echo Press [ENTER] to continue. ; read"
