@echo off
setlocal
if not defined JAVA_HOME (
    if exist "C:\Program Files\Java\jdk-21" (
        set "JAVA_HOME=C:\Program Files\Java\jdk-21"
    )
)
set "MAVEN_CMD="
for /r "%USERPROFILE%\.m2\wrapper\dists" %%F in (mvn.cmd) do (
    if exist "%%F" (
        set "MAVEN_CMD=%%F"
        goto :found
    )
)
:found
if defined MAVEN_CMD (
    call "%MAVEN_CMD%" %*
) else (
    mvn %*
)
endlocal
