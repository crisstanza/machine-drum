#!/bin/bash
clear ; cd "$(dirname "${0}")"

installDependencies() {
    npm install -g typescript
    npm install -g html-minifier-terser
    npm install -g html-validate
    
    npm config set allow-scripts=esbuild --location=user
    npm install -g tsx
    
    npm install --save-dev @types/node
}

showDependencies() {
    echo -n 'node: ' ; node -v
    echo -n 'npm: ' ; npm -v
    echo -n 'npx: ' ; npx -v
    echo -n 'tsc: ' ; tsc -v
    local ESBUILD_VERSION=`npx esbuild --version`
    echo "esbuild: ${ESBUILD_VERSION}"
    
    echo -n 'html-minifier-terser: ' ; html-minifier-terser --version
    echo -n 'html-validate: ' ; html-validate --version
    echo -n 'tsx: ' ; tsx --version
}

clean() {
    rm -Rf build --verbose
    echo ''
    rm -Rf src/js --verbose
    echo ''
    rm -Rf scripts/tmp --verbose
}

cleanDSStore() {
    find . -name ".DS_Store" -type f -delete
}

transpileJS() {
    echo ''
    echo 'npx tsc --listEmittedFiles'
    echo ''
    tsc --listEmittedFiles || exit 1
    echo ''
}

transpileJSAndWatch() {
    echo ''
    echo 'npx tsc --listEmittedFiles --watch'
    echo ''
    npx tsc --listEmittedFiles --watch
    echo ''
}

minifyJS() {
    npx esbuild `find . -wholename '*/src/js/*.mjs'` --outdir=build/js --minify --format=esm --out-extension:.js=.mjs || exit 1
}

minifyCSS() {
    npx esbuild `find . -wholename '*/src/css/*.css'` --outdir=build/css --minify || exit 1
}

minifyHTML() {
    html-validate "src/**/*.html" || exit 1
    
    while IFS= read -r file ; do
        local DEST="build/${file#src/}"
        mkdir -p "$(dirname "${DEST}")"
        html-minifier-terser --collapse-whitespace --remove-comments --minify-js true --minify-css true --no-include-auto-generated-tags "${file}" -o "${DEST}" || exit 1
        local ORIG_SIZE=$(wc -c < "${file}" | tr -d ' ')
        local MIN_SIZE=$(wc -c < "${DEST}" | tr -d ' ')
        echo "minified: ${file} -> ${DEST} (${ORIG_SIZE}B -> ${MIN_SIZE}B)"
    done < <(find src -type f -name "*.html")
}

viteHelp() {
    npx vite --help
}

httpServerHelp() {
    npx http-server --help
}

liveServerHelp() {
    npx live-server --help
}

run() {
    # VITE works fine, but you can serve only the current folder
    # and it does not return 404 for not found paths:
    # cd src ; npx vite --port 8888 --open ; cd ..
    
    # HTTP-SERVER works fine, but it has no live reload:
    # npx http-server src -p 8888 -o -c-1
    
    # LIVE-SERVER works fine and without the limitations
    # previously mentioned:
    npx live-server src --port=8888
}

runTests() {
    npx tsx --test --experimental-test-coverage --test-coverage-exclude=tests/** tests/**/*.test.ts || exit 1
}

build() {
    clean
    mkdir build
    
    runTests
    echo ''
    
    minifyCSS
    transpileJS
    minifyJS
    
    echo ''
    cp src/*.* build --verbose
    
    local DO_NOT_COPY=()
    DO_NOT_COPY+=('.vite')
    DO_NOT_COPY+=('css')
    DO_NOT_COPY+=('js')
    DO_NOT_COPY+=('ts')
    
    for filePath in src/*/ ; do
        local FOLDER_NAME=`basename ${filePath}`
        local CONTAINS=`_array_contains DO_NOT_COPY "${FOLDER_NAME}"`
        if [[ "${CONTAINS}" == 'false' ]] ; then
            cp -r "${filePath}" build --verbose
        else
            echo "omitted: ${FOLDER_NAME}"
        fi
    done
    echo ''
    
    local TS=`date +%s`
    shopt -s globstar nullglob
    for filePath in build/**/*.html ; do
        _replace_in_file '${TS}' "${TS}" "${filePath}"
    done
    shopt -u globstar
    
    echo ''
    minifyHTML
}

runBuild() {
    # cd build ; npx vite --port 9999 --open ; cd ..
    npx live-server build --port=9999
}

checkAudios() {
    _generate_audios_report "bass" "bass"
    _generate_audios_report "drums" "drums"
    _generate_audios_report "guitar-clean" "guitarClean"
    _generate_audios_report "piano" "piano"
    node --watch scripts/check-audios.ts
}

trimAudios() {
    #
    # run from an elevated command shell: choco install ffmpeg
    #
    _trim_audios "drums" "-150" "0.5" "1"
    _trim_audios "bass" "-150" "0.5" "1"
    _trim_audios "guitar-clean" "-150" "0.5" "1"
    _trim_audios "piano" "-150" "0.5" "1"
}

function _generate_audios_report() { # pseudo-private
    local FOLDER="${1}"
    local VARIABLE="${2}"
    echo "export const ${VARIABLE} = " > scripts/tmp/${FOLDER}.mts
    ls -1 src/audio/${FOLDER}/ | awk -F. '{print $1}' | jq -R . | jq -s . >> scripts/tmp/${FOLDER}.mts
}

function _trim_audios() { # pseudo-private
    local FOLDER="${1}"
    local THRESHOLD="${2}"
    local FADE_OUT="${3}"
    local CHANNELS="${4}"
    local FOLDER_PATH="scripts/tmp/audio/${FOLDER}"
    rm -Rf "${FOLDER_PATH}"
    mkdir -p "${FOLDER_PATH}"
    for filePath in src/audio/${FOLDER}/*.wav ; do
        local FILE_NAME=`basename ${filePath}`
        local PARAMS="silenceremove=start_periods=1:start_duration=0:start_threshold=${THRESHOLD}dB,areverse,silenceremove=start_periods=1:start_duration=0:start_threshold=${THRESHOLD}dB,afade=t=in:d=${FADE_OUT},areverse"
        ffmpeg -i "$filePath" -af "${PARAMS}" -c:a pcm_s24le -ac ${CHANNELS} "${FOLDER_PATH}/${FILE_NAME}" -y
    done
    mv "${FOLDER_PATH}"/*.wav src/audio/${FOLDER}/
}

function _array_contains() { # pseudo-private
    local -n ARRAY="${1}"
    local STR="${2}"
    for item in ${ARRAY[*]} ; do
        if [[ "${item}" == "${STR}" ]] ; then
            echo 'true'
            return
        fi
    done
    echo 'false'
}

function _replace_in_file() { # pseudo-private
    local OLD="${1}"
    local NEW="${2}"
    local FILE="${3}"
    sed -i "s/${OLD}/${NEW}/gw /dev/stdout" "${FILE}" || exit 1
}

function _restore_some_folders() { # pseudo-private
    local GIT_COMMIT=f45c11b011fdcc3da56622c148f9360f824e6779
    echo git restore --source=${GIT_COMMIT} --worktree -- src/audio/bass
    echo git restore --source=${GIT_COMMIT} --worktree -- src/audio/drums
    echo git restore --source=${GIT_COMMIT} --worktree -- src/audio/guitar-clean
}

function _revert_some_commits() { # pseudo-private
    local AMOUNT=2
    echo git revert --no-commit HEAD~${AMOUNT}..
}

########################## HIC SUNT DRACONES ##########################

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[0;33m'
BLUE='\e[34m'
PURPLE='\033[0;35m'
CYAN='\033[0;36m'
WHITE='\033[0;37m'

BOLD='\e[1m'
ITALIC='\e[3m'

RESET='\e[0m'

COMMANDS=()
MIN_OPTION=0
MAX_OPTION=0

function _init_commands() { # pseudo-private
    local I=1
    shopt -s lastpipe
    cat `basename ${0}` | grep -v '^function\s_' | grep '()\s{' | \
    while read functionName ; do
        local COMMAND=${functionName%%()*}
        if [[ "${COMMAND}" != 'quit' ]] ; then
            if (( I == 1 )) ; then
                MIN_OPTION=1
            fi
            COMMANDS[${I}]=${COMMAND}
            (( I++ ))
        fi
    done
    shopt -u lastpipe
    (( MAX_OPTION = I - 1 ))
}

function _quit() { # pseudo-private
    exit 0;
}

function _validate_option() { # pseudo-private
    local CANDIDATE="${1}"
    if (( CANDIDATE > MAX_OPTION || CANDIDATE < MIN_OPTION )) ; then
        echo 0
    else
        echo 1
    fi
}

function _validate_command() { # pseudo-private
    local CANDIDATE="${1}"
    if [[ "${CANDIDATE}" == 'clear' ]] ; then
        echo 1
        return
    fi
    for command in ${COMMANDS[*]} ; do
        if [[ "${command}" == "${CANDIDATE}" ]] ; then
            echo 1
            return
        fi
    done
    echo 0
}

function _invalid_option() { # pseudo-private
    local OPTION="${1}"
    echo -e "${RED}[ERROR]${RESET} Invalid option: ${GREEN}${OPTION}${RESET}.\n"
}

function _invalid_command() { # pseudo-private
    local OPTION="${1}"
    echo -e "${RED}[ERROR]${RESET} Invalid command: ${GREEN}${OPTION}${RESET}.\n"
}

function _print_quit() { # pseudo-private
    echo -e " ${BLUE}q)${RESET} ${ITALIC}quit${RESET}"
}

function _print_separator() { # pseudo-private
    echo -ne ${CYAN}
    printf '%*s\n' "$(tput cols)" '' | tr ' ' _
    echo -ne ${RESET}
}

function _run_commands() { # pseudo-private
    local INPUTS="${@}"
    for input in ${INPUTS} ; do
        local COMMAND_TO_RUN=''
        if [[ "${input}" =~ ^[0-9]+$ ]] ; then
            local IS_VALID_OPTION=`_validate_option "${input}"`
            if (( ${IS_VALID_OPTION} == 1 )) ; then
                COMMAND_TO_RUN=${COMMANDS[input]}
            else
                _invalid_option "${input}"
            fi
            elif [[ "${input}" == -* ]] ; then
            _invalid_option "${input}"
        else
            if [[ "${input,,}" == 'q' || "${input,,}" == 'quit' ]] ; then
                COMMAND_TO_RUN='_quit'
            else
                local IS_VALID_COMMAND=`_validate_command "${input}"`
                if (( ${IS_VALID_COMMAND} == 1 )) ; then
                    COMMAND_TO_RUN=${input}
                else
                    _invalid_command "${input}"
                fi
            fi
        fi
        if [[ "${COMMAND_TO_RUN}" != "" ]] ; then
            "${COMMAND_TO_RUN}"
            echo
        fi
    done
}

function _menu() { # pseudo-private
    while true ; do
        _print_separator
        echo -e "\n${BOLD}Available commands:${RESET}\n"
        local IS_QUIT_PRINTED=0
        local I=1
        for command in ${COMMANDS[*]} ; do
            if [[ "${command}" == 'quit' ]] ; then
                _print_quit
                IS_QUIT_PRINTED=1
            else
                echo -e " ${GREEN}${I})${RESET} ${command}"
                (( I++ ))
            fi
        done
        if (( ${IS_QUIT_PRINTED} == 0 )) ; then
            _print_quit
        fi
        echo ; echo -n ': ' ; read -e options ; echo
        _run_commands "${options}"
    done
}

function _main() { # pseudo-private
    _init_commands
    if [ ${#} -eq 0 ] ; then
        echo -e "\n${BOLD}Usage:${RESET} ${0} [COMMANDS]\n"
        _menu
    else
        _run_commands "${@}"
    fi
}

_main "${@}"

########################## /HIC SUNT DRACONES ##########################
