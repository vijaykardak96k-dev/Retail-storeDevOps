# Deploy

Clean up the old install first (this DELETES the database):

    helm uninstall retail -n retail
    kubectl delete pvc,job --all -n retail

Install:

    helm install retail ./helm/retail-store -n retail --create-namespace --set admin.password='choose-one'
    kubectl get pods -n retail -w

Test without Ingress:

    kubectl port-forward -n retail svc/frontend 3000:3000
    # open http://localhost:3000

Ingress needs an NGINX Ingress Controller already installed.

If something is stuck:

    kubectl get pods,pvc,storageclass -n retail
    kubectl describe pod <pod> -n retail
    kubectl logs <pod> -n retail --all-containers

ImagePullBackOff on frontend: your raw k8s/ YAML uses vijaykardak/retail-frontend:v2
while the chart uses vijaykardak/frontend:v2. Use whichever exists on Docker Hub:

    helm upgrade retail ./helm/retail-store -n retail --reuse-values --set frontend.image=vijaykardak/retail-frontend:v2
