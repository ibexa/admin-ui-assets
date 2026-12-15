#! /bin/sh
# Script to prepare a admin-ui-assets bundle release as [version]-next branch

[ ! -f "bin/prepare_release.sh" ] && echo "This script has to be run the root of the bundle" && exit 1

print_usage()
{
    echo "Create a new version of admin-ui-assets bundle by creating new commit at [version]-next"
    echo "This script MUST be run from the bundle root directory. It will create"
    echo "a new commit at branch but this branch will NOT be pushed"
    echo ""
    echo "Usage: $1 -v <version> -b <branch>"
    echo "-v : where version will be used to create next branch"
    echo "-b : branch which will be merged into the next branch"
}

VERSION=""
BRANCH=""
while getopts ":h:v:b:" opt ; do
    case $opt in
        v ) VERSION=$OPTARG ;;
        b ) BRANCH=$OPTARG ;;
        h ) print_usage "$0"
            exit 0 ;;
        * ) print_usage "$0"
            exit 2 ;;
    esac
done

[ -z "$VERSION" ] && print_usage "$0" && exit 2
[ -z "$BRANCH" ] && print_usage "$0" && exit 2

check_command()
{
    $1 --version 2>&1 > /dev/null
    check_process "find '$1' in the PATH, is it installed?"
}

check_process()
{
    [ $? -ne 0 ] && echo "Fail to $1" && exit 3
}

check_command "git"
check_command "yarn"

NEXT_BRANCH="$VERSION-next"

echo "# Updating $BRANCH"
git checkout -q $BRANCH > /dev/null && git pull > /dev/null
check_process "update '$BRANCH'"

echo "# Merging $BRANCH to $NEXT_BRANCH"
git checkout -q $NEXT_BRANCH > /dev/null && git pull > /dev/null
git merge -q $BRANCH > /dev/null
check_process "merge $BRANCH to $NEXT_BRANCH"

# The "move-custom-types" script from package.json moves the custom types to the vendors
# directory and removes their source directory. That removal is committed on the next branch
# and merging the stable branch does not bring the directory back, so it is restored from the
# stable branch before every build.
#
# Known limitation, left on purpose: changing an existing file of this directory on the stable
# branch conflicts with its removal on the next branch, so the merge above fails. Resolve that
# merge by hand on the next branch (keep the files removed) and run this script again.
CUSTOM_TYPES_DIR="src/bundle/Resources/public/custom-types"
if git cat-file -e "$BRANCH:$CUSTOM_TYPES_DIR" 2>/dev/null; then
    echo "# Restoring $CUSTOM_TYPES_DIR from $BRANCH"
    git restore --source="$BRANCH" --worktree -- "$CUSTOM_TYPES_DIR"
    check_process "restore $CUSTOM_TYPES_DIR from $BRANCH"
fi

jq --indent 4 '.scripts["postinstall"] = "(cd node_modules/@ibexa/design-system && yarn install &&yarn packages:build)"' package.json > package.json.tmp && mv package.json.tmp package.json
./bin/prepare_release_files.sh
RELEASE_FILES_STATUS=$?
git checkout HEAD -- package.json
[ $RELEASE_FILES_STATUS -eq 0 ]
check_process "prepare the release files"

if [ -n "$(git status --porcelain -- src/bundle/Resources)" ]; then
    echo "# Commiting"
    git add src/bundle/Resources > /dev/null
    git commit -q -m "Version $VERSION"
    check_process "commit the assets"
else
    echo "# Nothing to commit"
fi

echo ""

if [ "$(git rev-parse HEAD)" != "$(git rev-parse origin/$NEXT_BRANCH)" ]; then
    echo "The branch '$NEXT_BRANCH' has been updated, please check that everything is correct"
    echo "then you can run:"
    echo "  git push origin $NEXT_BRANCH"
else
    echo "The branch '$NEXT_BRANCH' is already up to date, nothing to push"
fi
