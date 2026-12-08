#!/bin/bash

function file_watcher() {
    local PREVIOUS_STAT=$(stat ${1} | grep Modify)

    while true; do
        sleep ${3}

        local CURRENT_STAT=$(stat ${1} | grep Modify)

        if [[ "${PREVIOUS_STAT}" != "${CURRENT_STAT}" ]]; then
            echo "File(s) ${1} has changed."
            PREVIOUS_STAT=${CURRENT_STAT}

            ${2}
        fi
    done
}
