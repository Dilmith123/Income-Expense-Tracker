import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StatsService } from '../../services/stats.service';
import { StatsDTO } from '../../models/stats.model';
import { GraphDTO } from '../../models/graph.model';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzSpinModule } from 'ng-zorro-antd/spin';
import { NzPageHeaderModule } from 'ng-zorro-antd/page-header';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzStatisticModule } from 'ng-zorro-antd/statistic';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzDividerModule } from 'ng-zorro-antd/divider';
import { NzDescriptionsModule } from 'ng-zorro-antd/descriptions';
import { NzTagModule } from 'ng-zorro-antd/tag';
import { NzEmptyModule } from 'ng-zorro-antd/empty';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NgChartsModule } from 'ng2-charts';
import { ChartConfiguration, ChartType } from 'chart.js';

@Component({
  selector: 'app-stats-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    NzSpinModule,
    NzPageHeaderModule,
    NzCardModule,
    NzStatisticModule,
    NzGridModule,
    NzIconModule,
    NzDividerModule,
    NzDescriptionsModule,
    NzTagModule,
    NzEmptyModule,
    NzButtonModule,
    NgChartsModule
  ],
  templateUrl: './stats-dashboard.html',
  styleUrl: './stats-dashboard.scss'
})
export class StatsDashboard implements OnInit {

  stats: StatsDTO | null = null;
  graphData: GraphDTO | null = null;
  loading = false;
  
  // Chart configurations
  lineChartData: ChartConfiguration['data'] = {
    datasets: []
  };
  
  lineChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top'
      },
      tooltip: {
        mode: 'index',
        intersect: false
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function(value) {
            return '$' + value;
          }
        }
      }
    }
  };

  lineChartType: ChartType = 'line';

  constructor(
    private statsService: StatsService,
    private message: NzMessageService
  ) { }

  ngOnInit(): void {
    this.loadDashboard();
  }

  loadDashboard(): void {
    this.loading = true;
    
    // Load stats
    this.statsService.getStats().subscribe({
      next: (data) => {
        this.stats = data;
      },
      error: (error) => {
        console.error('Error loading stats:', error);
        this.message.error('Failed to load statistics');
      }
    });

    // Load chart data
    this.statsService.getChartData().subscribe({
      next: (data) => {
        this.graphData = data;
        this.prepareChartData(data);
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading chart data:', error);
        this.message.error('Failed to load chart data');
        this.loading = false;
      }
    });
  }

  prepareChartData(graphData: GraphDTO): void {
    // Create date labels for the last 28 days
    const dates = this.generateDateLabels(28);
    
    // Aggregate income by date
    const incomeByDate = this.aggregateByDate(graphData.incomeList);
    const expenseByDate = this.aggregateByDate(graphData.expenseList);
    
    // Map data to chart format
    const incomeData = dates.map(date => incomeByDate[date] || 0);
    const expenseData = dates.map(date => expenseByDate[date] || 0);

    this.lineChartData = {
      labels: dates,
      datasets: [
        {
          label: 'Income',
          data: incomeData,
          borderColor: '#52c41a',
          backgroundColor: 'rgba(82, 196, 26, 0.1)',
          fill: true,
          tension: 0.4
        },
        {
          label: 'Expense',
          data: expenseData,
          borderColor: '#ff4d4f',
          backgroundColor: 'rgba(255, 77, 79, 0.1)',
          fill: true,
          tension: 0.4
        }
      ]
    };
  }

  private generateDateLabels(days: number): string[] {
    const labels: string[] = [];
    const today = new Date();
    
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      labels.push(this.formatDate(date));
    }
    
    return labels;
  }

  private aggregateByDate(items: any[]): { [key: string]: number } {
    const result: { [key: string]: number } = {};
    
    items.forEach(item => {
      const dateKey = this.formatDate(new Date(item.date));
      result[dateKey] = (result[dateKey] || 0) + item.amount;
    });
    
    return result;
  }

  private formatDate(date: Date): string {
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${month}/${day}`;
  }

  getBalanceStatus(): string {
    if (!this.stats) return 'default';
    return this.stats.balance >= 0 ? 'success' : 'error';
  }

}
