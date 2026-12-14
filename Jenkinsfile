pipeline {
    agent any

    environment {
        DOCKER_IMAGE = 'sahana9632/techquiz:v1'
    }

    stages {

        stage('Checkout') {
            steps {
                echo 'Getting source code from GitHub'
                checkout scm
            }
        }

        stage('Build') {
            steps {
                echo 'Building TechQuiz Docker Image'
                bat 'docker build -t %DOCKER_IMAGE% .'
            }
        }

        stage('Push to Docker Hub') {
            steps {
                echo 'Pushing image to Docker Hub'

                withCredentials([
                    usernamePassword(
                        credentialsId: 'dockerhub-creds',
                        usernameVariable: 'DOCKER_USER',
                        passwordVariable: 'DOCKER_PASS'
                    )
                ]) {
                    bat '''
                        echo %DOCKER_PASS% | docker login -u %DOCKER_USER% --password-stdin
                        docker push %DOCKER_IMAGE%
                        docker logout
                    '''
                }
            }
        }

        stage('Deploy') {
            steps {
                echo 'Deploying TechQuiz Container'

                bat 'docker pull %DOCKER_IMAGE%'
                bat 'docker rm -f techquiz-container || exit /b 0'
                bat 'docker run -d --name techquiz-container -p 8081:80 %DOCKER_IMAGE%'
            }
        }
    }

    post {
        success {
            echo 'TechQuiz successfully pushed and deployed!'
        }

        failure {
            echo 'TechQuiz pipeline failed!'
        }
    }
}