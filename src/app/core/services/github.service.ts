import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, catchError, of } from 'rxjs';
import { GitHubRepo } from '../models/portfolio.models';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class GitHubService {
  private readonly baseUrl = environment.githubApiUrl;
  private readonly username = environment.githubUsername;
  
  constructor(private http: HttpClient) {}
  
  getRepositories(): Observable<GitHubRepo[]> {
    return this.http.get<GitHubRepo[]>(
      `${this.baseUrl}/users/${this.username}/repos?sort=updated&per_page=20`
    ).pipe(
      map(repos => repos.filter(repo => !repo.name.includes('.github'))),
      catchError(() => of([]))
    );
  }
  
  getFeaturedRepositories(): Observable<GitHubRepo[]> {
    return this.getRepositories().pipe(
      map(repos => repos.slice(0, 6))
    );
  }
  
  getRepository(name: string): Observable<GitHubRepo | null> {
    return this.http.get<GitHubRepo>(
      `${this.baseUrl}/repos/${this.username}/${name}`
    ).pipe(
      catchError(() => of(null))
    );
  }
}
