arr = [1,1,2,2,3,4,4]
pos=0
for i in range(len(arr)):
    if arr[i-1]!=arr[i]:
        arr[pos]=arr[i]
        pos+=1
print(arr[:pos])
        