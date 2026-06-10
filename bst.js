function kthSmallest(root,k){
    let count=0
    let ans=null

    function inorder(node){
        if(!node) return

        inorder(node.left)

        count++
        if(count===k){
            ans=node.val
            return 
        }

        inorder(node.right)
    }

    inorder(root)
    return ans
}