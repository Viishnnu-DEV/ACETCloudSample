pipeline {
  agent any

  environment {
    AWS_REGION       = 'ap-south-1'
    ECR_REGISTRY     = "${env.AWS_ACCOUNT_ID}.dkr.ecr.${AWS_REGION}.amazonaws.com"
    IMAGE_NAME       = 'acet-ai-placement-portal'
    IMAGE_TAG        = "${BUILD_NUMBER}"
    EKS_CLUSTER_NAME = 'acet-cluster'
  }

  stages {
    stage('Checkout') {
      steps {
        checkout scm
      }
    }

    stage('Validate Node App') {
      steps {
        sh 'npm install && node --check server.js'
      }
    }

    stage('Docker Build') {
      steps {
        sh "docker build -t ${IMAGE_NAME}:${IMAGE_TAG} -t ${IMAGE_NAME}:latest ."
      }
    }

    stage('Push to AWS ECR') {
      when {
        expression { return env.AWS_ACCOUNT_ID?.trim() }
      }
      steps {
        sh """
          aws ecr get-login-password --region ${AWS_REGION} | docker login --username AWS --password-stdin ${ECR_REGISTRY}
          docker tag ${IMAGE_NAME}:${IMAGE_TAG} ${ECR_REGISTRY}/${IMAGE_NAME}:${IMAGE_TAG}
          docker push ${ECR_REGISTRY}/${IMAGE_NAME}:${IMAGE_TAG}
        """
      }
    }

    stage('Deploy to Kubernetes') {
      when {
        expression { return env.DEPLOY_TO_K8S == 'true' }
      }
      steps {
        sh """
          aws eks update-kubeconfig --region ${AWS_REGION} --name ${EKS_CLUSTER_NAME}
          kubectl apply -f k8s/namespace.yaml
          kubectl apply -f k8s/deployment.yaml
          kubectl apply -f k8s/service.yaml
          kubectl apply -f k8s/hpa.yaml
          kubectl rollout status deployment/acet-ai-placement -n acet-placement --timeout=120s
        """
      }
    }
  }

  post {
    success {
      echo 'Pipeline completed successfully.'
    }
    failure {
      echo 'Pipeline failed. Check stage logs above.'
    }
  }
}
